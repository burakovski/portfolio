/**
 * Load known vacancy URLs / fingerprints from job-search-context.md
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { externalJobId, normalizeUrl, vacancyFingerprint } from "./job-merge.mjs";

const URL_RE = /https?:\/\/[^\s|)>`"']+/gi;

export function loadHistoryFromContext(contextPath) {
  const abs = resolve(process.cwd(), contextPath);
  if (!existsSync(abs)) {
    return { urls: new Set(), job_ids: new Set(), fingerprints: new Set() };
  }

  const text = readFileSync(abs, "utf8");
  const urls = new Set();
  const job_ids = new Set();
  const fingerprints = new Set();

  for (const m of text.matchAll(URL_RE)) {
    const url = m[0].replace(/[.,;]+$/, "");
    urls.add(normalizeUrl(url));
    const id = externalJobId(url);
    if (id) job_ids.add(id);
  }

  const fpSection = text.indexOf("## Vacancy history");
  if (fpSection !== -1) {
    const block = text.slice(fpSection);
    for (const line of block.split("\n")) {
      if (!line.startsWith("|") || line.includes("company | title")) continue;
      const cols = line.split("|").map((c) => c.trim());
      if (cols.length < 4 || cols[1] === "company") continue;
      const company = cols[1];
      const title = cols[2];
      if (company && title && company !== "—") {
        fingerprints.add(vacancyFingerprint({ company, title, location: "" }));
      }
      const urlCol = cols[3];
      if (urlCol?.startsWith("http")) {
        urls.add(normalizeUrl(urlCol));
        const id = externalJobId(urlCol);
        if (id) job_ids.add(id);
      }
    }
  }

  return { urls, job_ids, fingerprints };
}

export function isJobInHistory(job, history) {
  const url = normalizeUrl(job.original_url || job.url || "");
  if (url && history.urls.has(url)) return true;

  const id = externalJobId(job.original_url || job.url || "");
  if (id && history.job_ids.has(id)) return true;

  const fp = job.fingerprint || vacancyFingerprint(job);
  if (fp && history.fingerprints.has(fp)) return true;

  return false;
}

/** Rolling KPI from merged artifacts (last N calendar days, Minsk filenames) */
export function rollingKpiFromArtifacts(dailyDir, date, days = 7) {
  const dir = resolve(process.cwd(), dailyDir);
  if (!existsSync(dir)) return null;

  const files = readdirSync(dir).filter((f) => f.endsWith("-merged-raw.json"));
  const target = date;
  const start = Date.parse(`${target}T00:00:00Z`) - (days - 1) * 86400000;

  let runs = 0;
  let raw_total = 0;
  let in_window = 0;
  let backfill_new = 0;

  for (const f of files) {
    const d = f.slice(0, 10);
    const t = Date.parse(`${d}T12:00:00Z`);
    if (Number.isNaN(t) || t < start) continue;
    try {
      const art = JSON.parse(readFileSync(resolve(dir, f), "utf8"));
      runs += 1;
      raw_total += art.stats?.raw_total ?? 0;
      in_window += art.stats?.in_window ?? 0;
      backfill_new += art.stats?.backfill_new ?? 0;
    } catch {
      /* skip corrupt */
    }
  }

  return { days, runs, raw_total, in_window, backfill_new };
}
