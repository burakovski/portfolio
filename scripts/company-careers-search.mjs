#!/usr/bin/env node
/**
 * Mechanic 2 — Company / Career / ATS search
 *
 * For each company in watchlist:
 *   careers page → discover ATS links → probe Greenhouse / Ashby / Lever / …
 *   → filter Product / UX design titles → write raw artifact
 *
 * KZ channel (--priority KZ):
 *   Kazakhstan companies · classify remote-from-BY eligibility
 *   · see scripts/lib/kz-eligibility.mjs
 *
 * BY channel (--priority BY):
 *   Belarus hiring pool · per-vacancy BY eligibility
 *   · see scripts/lib/by-eligibility.mjs
 *
 * Usage:
 *   node scripts/company-careers-search.mjs
 *   node scripts/company-careers-search.mjs --priority KZ
 *   node scripts/company-careers-search.mjs --priority A,EU
 *   node scripts/company-careers-search.mjs --all --days 14
 *   node scripts/company-careers-search.mjs --dry-run --priority KZ
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  annotateByJob,
  byJobSortKey,
  isByChannelApplyable,
  BY_STATUS,
} from "./lib/by-eligibility.mjs";
import {
  annotateKzJob,
  isKzChannelApplyable,
  kzJobSortKey,
  KZ_STATUS,
} from "./lib/kz-eligibility.mjs";
import { checkVacancyBlacklist, isDesignTitleAllowed } from "./lib/blacklist.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const WATCHLIST = resolve(__dirname, "data/company-careers-watchlist.json");
const UA =
  "Mozilla/5.0 (compatible; EskvizJobSearch/1.0; +https://siarheiburakouski.eskviz.com)";

const DESIGN_TITLE =
  /product\s*design|product\s*designer|ux\/ui|ux\s*design|ui\s*design|experience\s*design|design\s*system|interaction\s*design|продуктов(?:ый|ого)?\s*дизайн|ux[\s-]?ui|дизайнер\s*интерф/i;
const EXCLUDE_TITLE =
  /graphic|motion|marketing|brand\s*design|game\s*design|illustrat|video\s*design|3d\s*artist|art\s*director|visual\s*designer|communication\s*design|creative\s*director|performance\s*design|interior/i;

const ATS_PATTERNS = [
  { type: "greenhouse", re: /(?:boards|job-boards)(?:\.eu)?\.greenhouse\.io\/([a-z0-9-]+)/gi },
  { type: "ashby", re: /jobs\.ashbyhq\.com\/([a-z0-9-]+)/gi },
  { type: "lever", re: /jobs(?:\.eu)?\.lever\.co\/([a-z0-9-]+)/gi },
  { type: "workable", re: /apply\.workable\.com\/([a-z0-9-]+)/gi },
  { type: "smartrecruiters", re: /(?:jobs|careers)\.smartrecruiters\.com\/([a-z0-9-]+)/gi },
  { type: "teamtailor", re: /([a-z0-9-]+)\.teamtailor\.com/gi },
  { type: "workday", re: /([a-z0-9-]+)\.wd\d+\.myworkdayjobs\.com/gi },
];

function usage() {
  console.error(`Usage:
  node scripts/company-careers-search.mjs [--priority A,B,EU,KZ] [--all] [--days N] [--dry-run] [--out path] [--include-kz-excluded]

Defaults: priority A,B,EU · days=14 · out=job-search-daily/YYYY-MM-DD-company-raw.json
KZ channel: --priority KZ → eligibility + *-company-kz-raw.json`);
  process.exit(1);
}

function parseArgs(argv) {
  const opts = {
    priorities: new Set(["A", "B", "EU"]),
    all: false,
    days: 14,
    dryRun: false,
    out: null,
    includeKzExcluded: false,
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--priority") opts.priorities = new Set(argv[++i].split(",").map((s) => s.trim()));
    else if (a === "--all") opts.all = true;
    else if (a === "--days") opts.days = Number(argv[++i]);
    else if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--out") opts.out = argv[++i];
    else if (a === "--include-kz-excluded") opts.includeKzExcluded = true;
    else usage();
  }
  if (opts.all) opts.priorities = null;
  return opts;
}

function minskDate(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Minsk",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function domainSlug(url) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return host.split(".")[0];
  } catch {
    return null;
  }
}

async function fetchText(url, ms = 15000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": UA, Accept: "text/html,application/json" },
      redirect: "follow",
    });
    if (!res.ok) return { ok: false, status: res.status, text: "" };
    return { ok: true, status: res.status, text: await res.text() };
  } catch (e) {
    return { ok: false, status: 0, error: String(e.message || e), text: "" };
  } finally {
    clearTimeout(t);
  }
}

async function fetchJson(url, ms = 15000) {
  const r = await fetchText(url, ms);
  if (!r.ok) return { ok: false, ...r, data: null };
  try {
    return { ok: true, data: JSON.parse(r.text) };
  } catch {
    return { ok: false, error: "invalid json", data: null };
  }
}

function discoverAtsFromHtml(html) {
  const found = new Map();
  for (const { type, re } of ATS_PATTERNS) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(html)) !== null) {
      const slug = m[1].toLowerCase();
      if (!found.has(`${type}:${slug}`)) found.set(`${type}:${slug}`, { type, slug });
    }
  }
  return [...found.values()];
}

function discoverAtsFromUrl(careersUrl) {
  const found = [];
  for (const { type, re } of ATS_PATTERNS) {
    re.lastIndex = 0;
    const m = re.exec(careersUrl);
    if (m) found.push({ type, slug: m[1].toLowerCase() });
  }
  return found;
}

function collectSlugs(company) {
  const slugs = new Set();
  for (const s of company.slugs || []) slugs.add(s);
  slugs.add(slugify(company.name));
  const d = domainSlug(company.careersUrl);
  if (d) slugs.add(d);
  return [...slugs];
}

function buildAtsCandidates(company) {
  const map = new Map();
  const add = (type, slug, source) => {
    const key = `${type}:${slug}`;
    if (!map.has(key)) map.set(key, { type, slug, source });
  };

  for (const [type, slug] of Object.entries(company.ats || {})) add(type, slug, "watchlist.ats");
  for (const { type, slug } of discoverAtsFromUrl(company.careersUrl))
    add(type, slug, "careersUrl");
  for (const slug of collectSlugs(company)) {
    add("greenhouse", slug, "slug.guess");
    add("ashby", slug, "slug.guess");
    add("lever", slug, "slug.guess");
  }
  return [...map.values()];
}

function isDesignTitle(title, company = "") {
  if (!title) return false;
  if (EXCLUDE_TITLE.test(title)) return false;
  if (!DESIGN_TITLE.test(title)) return false;
  return isDesignTitleAllowed(title, company);
}

function withinDays(iso, days) {
  if (!iso) return true;
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return true;
  return Date.now() - t <= days * 86400000;
}

function companyMatchesPriority(company, priorities) {
  if (priorities.has(company.priority)) return true;
  return (company.channels || []).some((ch) => priorities.has(ch));
}

function isKzChannelCompany(company) {
  return company.region === "KZ" || company.priority === "KZ" || (company.channels || []).includes("KZ");
}

function isByChannelCompany(company) {
  return company.region === "BY" || company.priority === "BY" || (company.channels || []).includes("BY");
}

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 4000);
}

function normJob(partial) {
  return {
    company: partial.company,
    title: partial.title,
    url: partial.url,
    location: partial.location || null,
    remote: partial.remote ?? null,
    published_at: partial.published_at || null,
    publication_date: partial.publication_date || "unknown",
    source: partial.source,
    source_type: partial.source_type,
    priority: partial.priority,
    description: partial.description || null,
  };
}

async function fetchGreenhouse(slug) {
  const url = `https://boards-api.greenhouse.io/v1/boards/${slug}/jobs?content=true`;
  const r = await fetchJson(url);
  if (!r.ok || !r.data?.jobs) return [];
  return r.data.jobs.map((j) => ({
    title: j.title,
    url: j.absolute_url,
    location: j.location?.name || null,
    remote: /remote/i.test(j.location?.name || ""),
    published_at: j.updated_at || j.first_published || null,
    description: stripHtml(j.content || ""),
    source: url,
    source_type: "greenhouse",
  }));
}

async function fetchAshby(slug) {
  const url = `https://api.ashbyhq.com/posting-api/job-board/${slug}`;
  const r = await fetchJson(url);
  if (!r.ok || !r.data?.jobs) return [];
  return r.data.jobs
    .filter((j) => j.isListed !== false)
    .map((j) => ({
      title: j.title,
      url: j.jobUrl || `https://jobs.ashbyhq.com/${slug}/${j.id}`,
      location: j.location || (j.secondaryLocations || []).map((l) => l.location).join("; ") || null,
      remote: j.isRemote === true || j.workplaceType === "Remote",
      published_at: j.publishedAt || null,
      source: url,
      source_type: "ashby",
    }));
}

async function fetchLever(slug) {
  const url = `https://api.lever.co/v0/postings/${slug}?mode=json`;
  const r = await fetchJson(url);
  if (!r.ok || !Array.isArray(r.data)) return [];
  return r.data.map((j) => {
    const loc = j.categories?.location;
    const location = Array.isArray(loc) ? loc.join(", ") : loc || null;
    return {
      title: j.text,
      url: j.hostedUrl || j.applyUrl,
      location,
      remote: /remote/i.test(JSON.stringify(j.categories || {})),
      published_at: j.createdAt ? new Date(j.createdAt).toISOString() : null,
      description: j.descriptionPlain || j.description || null,
      source: url,
      source_type: "lever",
    };
  });
}

async function probeAts(type, slug) {
  if (type === "greenhouse") return fetchGreenhouse(slug);
  if (type === "ashby") return fetchAshby(slug);
  if (type === "lever") return fetchLever(slug);
  return [];
}

function scrapeCareersLinks(html, baseUrl, company) {
  const jobs = [];
  const hrefRe = /href=["']([^"']+)["'][^>]*>([^<]{4,120})</gi;
  let m;
  while ((m = hrefRe.exec(html)) !== null) {
    const href = m[1];
    const text = m[2].replace(/\s+/g, " ").trim();
    if (!isDesignTitle(text, company.name)) continue;
    let url = href;
    try {
      url = new URL(href, baseUrl).href;
    } catch {
      continue;
    }
    jobs.push({
      title: text,
      url,
      location: null,
      remote: /remote|удал/i.test(text),
      published_at: null,
      source: baseUrl,
      source_type: "careers_html",
    });
  }
  return jobs;
}

async function searchCompany(company, days) {
  const report = {
    company: company.name,
    priority: company.priority,
    region: company.region || null,
    ruCore: company.ruCore ?? false,
    careersUrl: company.careersUrl,
    ats_probed: [],
    ats_used: [],
    careers_fetch: null,
    design_jobs: [],
    errors: [],
  };

  let candidates = buildAtsCandidates(company);
  const careers = await fetchText(company.careersUrl);
  report.careers_fetch = careers.ok ? "ok" : `fail:${careers.status || careers.error}`;

  if (careers.ok && careers.text) {
    const discovered = discoverAtsFromHtml(careers.text);
    for (const d of discovered) {
      if (!candidates.some((c) => c.type === d.type && c.slug === d.slug)) {
        candidates.push({ ...d, source: "careers_html" });
      }
    }
    const htmlJobs = scrapeCareersLinks(careers.text, company.careersUrl, company);
    for (const j of htmlJobs) {
      if (!withinDays(j.published_at, days)) continue;
      report.design_jobs.push(normJob({ ...j, company: company.name, priority: company.priority }));
    }
  }

  const seenUrls = new Set(report.design_jobs.map((j) => j.url));
  const atsHits = new Map();

  for (const c of candidates) {
    const key = `${c.type}:${c.slug}`;
    if (report.ats_probed.includes(key)) continue;
    report.ats_probed.push(key);

    const jobs = await probeAts(c.type, c.slug);
    if (jobs.length === 0) continue;

    atsHits.set(key, { ...c, count: jobs.length });
    for (const j of jobs) {
      if (!isDesignTitle(j.title, company.name)) continue;
      if (!withinDays(j.published_at, days)) continue;
      if (seenUrls.has(j.url)) continue;
      seenUrls.add(j.url);
      report.design_jobs.push(
        normJob({
          ...j,
          company: company.name,
          priority: company.priority,
          publication_date: j.published_at ? j.published_at.slice(0, 10) : "unknown",
        }),
      );
    }
  }

  report.ats_used = [...atsHits.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, 3)
    .map((x) => `${x.type}:${x.slug}(${x.count})`);

  const beforeBl = report.design_jobs.length;
  report.design_jobs = report.design_jobs.filter((j) => {
    const bl = checkVacancyBlacklist({ title: j.title, company: j.company, description: j.description });
    return !bl.blocked;
  });
  report.blacklist_dropped = beforeBl - report.design_jobs.length;

  if (isKzChannelCompany(company)) {
    report.design_jobs = report.design_jobs.map((j) => annotateKzJob(j, company));
  } else if (isByChannelCompany(company)) {
    report.design_jobs = report.design_jobs.map((j) => annotateByJob(j, company));
  }

  return report;
}

async function poolMap(items, concurrency, fn) {
  const results = [];
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return results;
}

function buildKzMarkdown(kzArtifact) {
  const lines = [
    `# Kazakhstan Remote-from-BY Search · ${kzArtifact.date}`,
    "",
    `- generated_at: ${kzArtifact.generated_at}`,
    `- companies_checked: ${kzArtifact.companies_checked}`,
    `- design_jobs_total: ${kzArtifact.design_jobs_total}`,
    `- applyable_from_by: ${kzArtifact.applyable_total}`,
    "",
    "Eligibility: REMOTE_BY > REMOTE_CIS > UNKNOWN (ruCore) > HYBRID_KZ > REMOTE_KZ_ONLY > OFFICE_KZ",
    "",
    "## Applyable from Belarus (main)",
    "",
  ];

  if (kzArtifact.applyable_jobs.length === 0) {
    lines.push("_None in window._");
  } else {
    lines.push("| # | Company | Title | Eligibility | Location | URL |");
    lines.push("|---|---------|-------|-------------|----------|-----|");
    kzArtifact.applyable_jobs.forEach((j, i) => {
      lines.push(
        `| ${i + 1} | ${j.company} | ${j.title.replace(/\|/g, "/")} | ${j.kz_eligibility} | ${j.location || "—"} | ${j.url} |`,
      );
    });
  }

  lines.push("", "## Excluded (KZ-only / office / hybrid)", "");
  if (kzArtifact.excluded_jobs.length === 0) {
    lines.push("_None._");
  } else {
    lines.push("| # | Company | Title | Eligibility | Location |");
    lines.push("|---|---------|-------|-------------|----------|");
    kzArtifact.excluded_jobs.forEach((j, i) => {
      lines.push(
        `| ${i + 1} | ${j.company} | ${j.title.replace(/\|/g, "/")} | ${j.kz_eligibility} | ${j.location || "—"} |`,
      );
    });
  }

  lines.push("", "## UNKNOWN — verify with recruiter", "");
  const unknown = [...kzArtifact.applyable_jobs, ...kzArtifact.excluded_jobs].filter(
    (j) => j.kz_eligibility === KZ_STATUS.UNKNOWN,
  );
  if (unknown.length === 0) {
    lines.push("_None._");
  } else {
    for (const j of unknown) {
      lines.push(`- **${j.company}** — ${j.title} · ${j.location || "—"} · ${j.url}`);
    }
  }

  return lines.join("\n");
}

function buildKzArtifact(date, companies, company_reports, jobs, daysWindow, includeKzExcluded) {
  const companyByName = new Map(companies.map((c) => [c.name, c]));
  const sorted = [...jobs].sort((a, b) => {
    const ca = companyByName.get(a.company) || {};
    const cb = companyByName.get(b.company) || {};
    const rankDiff = kzJobSortKey(a, ca) - kzJobSortKey(b, cb);
    if (rankDiff !== 0) return rankDiff;
    return (b.published_at || "").localeCompare(a.published_at || "");
  });

  const applyable_jobs = sorted.filter((j) => isKzChannelApplyable(j.kz_eligibility));
  const excluded_jobs = sorted.filter((j) => !isKzChannelApplyable(j.kz_eligibility));

  return {
    date,
    generated_at: new Date().toISOString(),
    mechanic: "2-kz",
    channel: "KZ",
    days_window: daysWindow,
    companies_checked: companies.length,
    companies_with_design: company_reports.filter((r) => r.design_jobs.length > 0).length,
    design_jobs_total: jobs.length,
    applyable_total: applyable_jobs.length,
    excluded_total: excluded_jobs.length,
    include_kz_excluded: includeKzExcluded,
    eligibility_legend: Object.values(KZ_STATUS),
    company_reports,
    jobs: includeKzExcluded ? sorted : applyable_jobs,
    applyable_jobs,
    excluded_jobs,
  };
}

function buildByMarkdown(byArtifact) {
  const lines = [
    `# Belarus Hiring Pool (Mechanic 2) · ${byArtifact.date}`,
    "",
    `- generated_at: ${byArtifact.generated_at}`,
    `- companies_checked: ${byArtifact.companies_checked}`,
    `- design_jobs_total: ${byArtifact.design_jobs_total}`,
    `- applyable_or_check: ${byArtifact.applyable_total}`,
    "",
    "Eligibility per vacancy: BY_CONFIRMED > BY_REMOTE_OK > UNKNOWN > BY_CHECK > BY_GEO_MISMATCH > BY_OFFICE_OTHER",
    "",
    "Daily Tier A: Andersen, Aston, Innowise, Itransition, Viber, Gurtam, LeverX, SoftTeco, Solbeg, IBA, ISsoft, EffectiveSoft, ScienceSoft",
    "",
    "## Main list (confirmed / remote / check)",
    "",
  ];

  if (byArtifact.applyable_jobs.length === 0) {
    lines.push("_None in window._");
  } else {
    lines.push("| # | Company | Title | Eligibility | Location | URL |");
    lines.push("|---|---------|-------|-------------|----------|-----|");
    byArtifact.applyable_jobs.forEach((j, i) => {
      lines.push(
        `| ${i + 1} | ${j.company} | ${j.title.replace(/\|/g, "/")} | ${j.by_eligibility} | ${j.location || "—"} | ${j.url} |`,
      );
    });
  }

  lines.push("", "## Excluded (geo mismatch / office outside BY)", "");
  if (byArtifact.excluded_jobs.length === 0) {
    lines.push("_None._");
  } else {
    for (const j of byArtifact.excluded_jobs.slice(0, 40)) {
      lines.push(`- [${j.by_eligibility}] **${j.company}** — ${j.title} · ${j.location || "—"}`);
    }
  }

  lines.push("", "## BY_CHECK — verify each vacancy", "");
  const checks = [...byArtifact.applyable_jobs, ...byArtifact.excluded_jobs].filter(
    (j) => j.by_eligibility === BY_STATUS.BY_CHECK,
  );
  if (checks.length === 0) lines.push("_None._");
  else for (const j of checks) lines.push(`- **${j.company}** — ${j.title} · ${j.url}`);

  return lines.join("\n");
}

function buildByArtifact(date, companies, company_reports, jobs, daysWindow, includeExcluded) {
  const companyByName = new Map(companies.map((c) => [c.name, c]));
  const sorted = [...jobs].sort((a, b) => {
    const ca = companyByName.get(a.company) || {};
    const cb = companyByName.get(b.company) || {};
    const rankDiff = byJobSortKey(a, ca) - byJobSortKey(b, cb);
    if (rankDiff !== 0) return rankDiff;
    return (b.published_at || "").localeCompare(a.published_at || "");
  });

  const applyable_jobs = sorted.filter((j) => isByChannelApplyable(j.by_eligibility));
  const excluded_jobs = sorted.filter((j) => !isByChannelApplyable(j.by_eligibility));

  return {
    date,
    generated_at: new Date().toISOString(),
    mechanic: "2-by",
    channel: "BY",
    days_window: daysWindow,
    companies_checked: companies.length,
    companies_with_design: company_reports.filter((r) => r.design_jobs.length > 0).length,
    design_jobs_total: jobs.length,
    applyable_total: applyable_jobs.length,
    excluded_total: excluded_jobs.length,
    include_by_excluded: includeExcluded,
    eligibility_legend: Object.values(BY_STATUS),
    daily_tier_a: companies.filter((c) => c.byDailyTierA).map((c) => c.name),
    company_reports,
    jobs: includeExcluded ? sorted : applyable_jobs,
    applyable_jobs,
    excluded_jobs,
  };
}

function buildMarkdown(artifact) {
  const lines = [
    `# Company Search (Mechanic 2) · ${artifact.date}`,
    "",
    `- generated_at: ${artifact.generated_at}`,
    `- timezone: Europe/Minsk`,
    `- companies_checked: ${artifact.companies_checked}`,
    `- companies_with_design: ${artifact.companies_with_design}`,
    `- design_jobs_total: ${artifact.design_jobs_total}`,
    `- days_window: ${artifact.days_window}`,
    "",
    "## Coverage",
    "",
  ];

  for (const c of artifact.company_reports) {
    const n = c.design_jobs.length;
    const flag = n ? "✓" : "·";
    lines.push(
      `- ${flag} **${c.company}** (${c.priority}) — ${n} design · careers: ${c.careers_fetch} · ATS: ${c.ats_used.join(", ") || "—"}`,
    );
  }

  lines.push("", "## Design vacancies", "");
  if (artifact.jobs.length === 0) {
    lines.push("_No design titles in window._");
  } else {
    const hasKz = artifact.jobs.some((j) => j.kz_eligibility);
    const hasBy = artifact.jobs.some((j) => j.by_eligibility);
    if (hasKz || hasBy) {
      lines.push("| # | Company | Title | Eligibility | URL | Location | Published |");
      lines.push("|---|---------|-------|-------------|-----|----------|-----------|");
      artifact.jobs.forEach((j, i) => {
        lines.push(
          `| ${i + 1} | ${j.company} | ${j.title.replace(/\|/g, "/")} | ${j.kz_eligibility || j.by_eligibility || "—"} | ${j.url} | ${j.location || "—"} | ${j.publication_date} |`,
        );
      });
    } else {
      lines.push("| # | Company | Title | URL | Location | Published | Source |");
      lines.push("|---|---------|-------|-----|----------|-----------|--------|");
      artifact.jobs.forEach((j, i) => {
        lines.push(
          `| ${i + 1} | ${j.company} | ${j.title.replace(/\|/g, "/")} | ${j.url} | ${j.location || "—"} | ${j.publication_date} | ${j.source_type} |`,
        );
      });
    }
  }
  return lines.join("\n");
}

async function main() {
  const opts = parseArgs(process.argv);
  const watchlist = JSON.parse(readFileSync(WATCHLIST, "utf8"));
  let companies = watchlist.companies;
  if (opts.priorities) {
    companies = companies.filter((c) => companyMatchesPriority(c, opts.priorities));
  }

  const isKzRun = opts.priorities?.has("KZ") && opts.priorities.size === 1;
  const isByRun = opts.priorities?.has("BY") && opts.priorities.size === 1;

  if (isByRun) {
    const tierOrder = { A: 0, B: 1, C: 2 };
    companies.sort((a, b) => {
      if (Boolean(a.byDailyTierA) !== Boolean(b.byDailyTierA)) return a.byDailyTierA ? -1 : 1;
      return (tierOrder[a.byTier] ?? 9) - (tierOrder[b.byTier] ?? 9);
    });
  }

  const date = minskDate();
  const outBase = isKzRun ? "company-kz-raw" : isByRun ? "company-by-raw" : "company-raw";
  const outJson = opts.out ? opts.out : resolve(process.cwd(), `job-search-daily/${date}-${outBase}.json`);
  const outMd = outJson.replace(/\.json$/, ".md");

  console.error(
    `Mechanic 2${isKzRun ? " KZ" : isByRun ? " BY" : ""}: ${companies.length} companies · days=${opts.days} · priorities=${opts.priorities ? [...opts.priorities].join(",") : "ALL"}`,
  );

  const company_reports = await poolMap(companies, 6, async (c) => {
    process.stderr.write(`  … ${c.name}\n`);
    try {
      return await searchCompany(c, opts.days);
    } catch (e) {
      return {
        company: c.name,
        priority: c.priority,
        region: c.region || null,
        ruCore: c.ruCore ?? false,
        careersUrl: c.careersUrl,
        ats_probed: [],
        ats_used: [],
        careers_fetch: "error",
        design_jobs: [],
        errors: [String(e.message || e)],
      };
    }
  });

  let jobs = company_reports
    .flatMap((r) => r.design_jobs)
    .sort((a, b) => (b.published_at || "").localeCompare(a.published_at || ""));

  if (isKzRun) {
    const kzArtifact = buildKzArtifact(
      date,
      companies,
      company_reports,
      jobs,
      opts.days,
      opts.includeKzExcluded,
    );
    jobs = kzArtifact.jobs;

    if (opts.dryRun) {
      console.log(
        JSON.stringify(
          {
            summary: {
              ...kzArtifact,
              company_reports: undefined,
              jobs: jobs.slice(0, 20),
            },
          },
          null,
          2,
        ),
      );
      return;
    }

    mkdirSync(dirname(outJson), { recursive: true });
    writeFileSync(outJson, JSON.stringify(kzArtifact, null, 2));
    writeFileSync(outMd, buildKzMarkdown(kzArtifact));

    console.log(`Wrote ${outJson}`);
    console.log(`Wrote ${outMd}`);
    console.log(
      `KZ summary: ${kzArtifact.applyable_total} applyable · ${kzArtifact.excluded_total} excluded · ${kzArtifact.companies_with_design}/${kzArtifact.companies_checked} companies with design`,
    );
    return;
  }

  if (isByRun) {
    const byArtifact = buildByArtifact(
      date,
      companies,
      company_reports,
      jobs,
      opts.days,
      opts.includeKzExcluded,
    );
    jobs = byArtifact.jobs;

    if (opts.dryRun) {
      console.log(
        JSON.stringify(
          { summary: { ...byArtifact, company_reports: undefined, jobs: jobs.slice(0, 20) } },
          null,
          2,
        ),
      );
      return;
    }

    mkdirSync(dirname(outJson), { recursive: true });
    writeFileSync(outJson, JSON.stringify(byArtifact, null, 2));
    writeFileSync(outMd, buildByMarkdown(byArtifact));

    console.log(`Wrote ${outJson}`);
    console.log(`Wrote ${outMd}`);
    console.log(
      `BY summary: ${byArtifact.applyable_total} applyable/check · ${byArtifact.excluded_total} excluded · ${byArtifact.companies_with_design}/${byArtifact.companies_checked} companies with design`,
    );
    return;
  }

  const artifact = {
    date,
    generated_at: new Date().toISOString(),
    mechanic: 2,
    days_window: opts.days,
    companies_checked: companies.length,
    companies_with_design: company_reports.filter((r) => r.design_jobs.length > 0).length,
    design_jobs_total: jobs.length,
    company_reports,
    jobs,
  };

  if (opts.dryRun) {
    console.log(JSON.stringify({ summary: { ...artifact, company_reports: undefined, jobs: jobs.slice(0, 20) } }, null, 2));
    return;
  }

  mkdirSync(dirname(outJson), { recursive: true });
  writeFileSync(outJson, JSON.stringify(artifact, null, 2));
  writeFileSync(outMd, buildMarkdown(artifact));

  console.log(`Wrote ${outJson}`);
  console.log(`Wrote ${outMd}`);
  console.log(
    `Summary: ${artifact.companies_with_design}/${artifact.companies_checked} companies · ${artifact.design_jobs_total} design jobs`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
