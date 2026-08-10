/**
 * HeadHunter search helper — api.hh.ru + RSS fallback for regional hosts (hh.kz, almaty.hh.kz).
 */

const UA = "Mozilla/5.0 (compatible; EskvizJobSearch/1.0; +https://siarheiburakouski.eskviz.com)";

export const HH_KZ_SOURCES = [
  { id: "hh.kz", host: "https://hh.kz", area: 40, label: "hh.kz (Kazakhstan)" },
  { id: "almaty.hh.kz", host: "https://almaty.hh.kz", area: 160, label: "almaty.hh.kz" },
];

export const DESIGN_QUERIES = [
  "product designer",
  "product design",
  "продуктовый дизайнер",
  "ux/ui designer",
  "ux designer",
  "senior product designer",
  "product ux designer",
  "experience designer",
  "interaction designer",
  "lead product designer",
  "design system",
];

function decodeXml(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function parseRssItems(xml) {
  const items = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/gi;
  let m;
  while ((m = itemRe.exec(xml)) !== null) {
    const block = m[1];
    const pick = (tag) => {
      const r = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i").exec(block);
      return r ? decodeXml(r[1].trim()) : null;
    };
    const title = pick("title");
    const link = pick("link");
    const pubDate = pick("pubDate");
    const description = pick("description");
    if (!link || !title) continue;
    const companyMatch = description?.match(/Вакансия компании:\s*([^<]+)/i);
    const regionMatch = description?.match(/Регион:\s*([^<]+)/i);
    items.push({
      title,
      url: link,
      published_at: pubDate ? new Date(pubDate).toISOString() : null,
      publication_date: pubDate ? pubDate.slice(0, 10) : "unknown",
      company: companyMatch?.[1]?.trim() || null,
      location: regionMatch?.[1]?.trim() || null,
      description: description || null,
      source_type: "hh_rss",
    });
  }
  return items;
}

async function fetchText(url, ms = 15000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": UA, Accept: "application/rss+xml, application/json, text/html" },
      redirect: "follow",
    });
    if (!res.ok) return { ok: false, status: res.status, text: "" };
    return { ok: true, text: await res.text() };
  } catch (e) {
    return { ok: false, error: String(e.message || e), text: "" };
  } finally {
    clearTimeout(t);
  }
}

export async function searchHhRss({ host, area, query }) {
  const url = `${host}/search/vacancy/rss?area=${area}&text=${encodeURIComponent(query)}`;
  const r = await fetchText(url);
  if (!r.ok) return { ok: false, url, error: r.error || r.status, items: [] };
  return { ok: true, url, items: parseRssItems(r.text) };
}

export async function searchHhApi({ area, query, period = 7 }) {
  const url = `https://api.hh.ru/vacancies?text=${encodeURIComponent(query)}&area=${area}&period=${period}&per_page=100`;
  const r = await fetchText(url, 8000);
  if (!r.ok) return { ok: false, url, error: r.error || r.status, items: [] };
  try {
    const data = JSON.parse(r.text);
    const items = (data.items || []).map((j) => ({
      title: j.name,
      url: j.alternate_url,
      published_at: j.published_at ? new Date(j.published_at).toISOString() : null,
      publication_date: j.published_at ? j.published_at.slice(0, 10) : "unknown",
      company: j.employer?.name || null,
      location: j.area?.name || null,
      remote: /remote|удал/i.test(JSON.stringify(j.schedule || {}) + j.name),
      description: null,
      source_type: "hh_api",
      hh_id: j.id,
    }));
    return { ok: true, url, items };
  } catch {
    return { ok: false, url, error: "invalid json", items: [] };
  }
}

export async function searchHhSource(source, query, { useApi = true, period = 7 } = {}) {
  const rss = await searchHhRss({ host: source.host, area: source.area, query });
  if (rss.items.length > 0 || !useApi) return { ...rss, method: "rss" };

  const api = await searchHhApi({ area: source.area, query, period });
  if (api.ok && api.items.length > 0) return { ...api, method: "api" };

  return { ...rss, method: rss.items.length ? "rss" : "rss_empty", api_error: api.error };
}

export function vacancyIdFromUrl(url) {
  const m = /\/vacancy\/(\d+)/.exec(url || "");
  return m ? m[1] : null;
}

export function dedupeHhItems(items) {
  const map = new Map();
  for (const item of items) {
    const id = item.hh_id || vacancyIdFromUrl(item.url);
    const key = id || item.url;
    if (!map.has(key)) map.set(key, item);
  }
  return [...map.values()];
}
