#!/usr/bin/env node
/**
 * Mechanic 1 — hh.kz + almaty.hh.kz (Kazakhstan)
 *
 * RSS-first (api.hh.ru often blocked); dedupe; design title filter; KZ eligibility.
 *
 * Usage:
 *   node scripts/aggregator-hh-kz.mjs
 *   node scripts/aggregator-hh-kz.mjs --days 2 --dry-run
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  DESIGN_QUERIES,
  dedupeHhItems,
  HH_KZ_SOURCES,
  searchHhSource,
} from "./lib/hh-search.mjs";
import { annotateKzJob, isKzChannelApplyable, kzJobSortKey, KZ_STATUS } from "./lib/kz-eligibility.mjs";
import { checkVacancyBlacklist, isDesignTitleAllowed } from "./lib/blacklist.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));

const DESIGN_TITLE =
  /product\s*design|product\s*designer|ux\/ui|ux\s*design|ui\s*design|experience\s*design|design\s*system|interaction\s*design|продуктов(?:ый|ого)?\s*дизайн|ux[\s-]?ui|дизайнер\s*(интерф|ui|ux)/i;
const EXCLUDE_TITLE =
  /graphic|motion|marketing|brand\s*design|game\s*design|illustrat|video|3d|art\s*director|visual\s*designer|communication|interior|гейм|игров/i;

function minskDate(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Minsk",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

function parseArgs(argv) {
  const opts = { days: 2, dryRun: false, out: null, includeExcluded: false };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--days") opts.days = Number(argv[++i]);
    else if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--out") opts.out = argv[++i];
    else if (a === "--include-kz-excluded") opts.includeExcluded = true;
  }
  return opts;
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

function buildMarkdown(artifact) {
  const lines = [
    `# Mechanic 1 — hh.kz / almaty.hh.kz · ${artifact.date}`,
    "",
    `- generated_at: ${artifact.generated_at}`,
    `- days_window: ${artifact.days_window}`,
    `- sources: ${artifact.sources.map((s) => s.id).join(", ")}`,
    `- raw_total: ${artifact.raw_total}`,
    `- design_total: ${artifact.design_total}`,
    `- applyable_from_by: ${artifact.applyable_total}`,
    "",
    "## Coverage",
    "",
  ];
  for (const s of artifact.source_reports) {
    lines.push(`- **${s.source}** · query \`${s.query}\` · ${s.method} · ${s.count} raw`);
  }

  lines.push("", "## Applyable from Belarus", "");
  if (artifact.applyable_jobs.length === 0) {
    lines.push("_None in window._");
  } else {
    lines.push("| # | Title | Company | Eligibility | Location | URL | Published |");
    lines.push("|---|-------|---------|-------------|----------|-----|-----------|");
    artifact.applyable_jobs.forEach((j, i) => {
      lines.push(
        `| ${i + 1} | ${j.title.replace(/\|/g, "/")} | ${j.company || "—"} | ${j.kz_eligibility} | ${j.location || "—"} | ${j.url} | ${j.publication_date} |`,
      );
    });
  }

  lines.push("", "## Excluded / check recruiter", "");
  for (const j of artifact.excluded_jobs.slice(0, 30)) {
    lines.push(`- [${j.kz_eligibility}] ${j.title} · ${j.company || "—"} · ${j.url}`);
  }

  return lines.join("\n");
}

async function main() {
  const opts = parseArgs(process.argv);
  const date = minskDate();
  const outJson =
    opts.out || resolve(process.cwd(), `job-search-daily/${date}-hh-kz-raw.json`);
  const outMd = outJson.replace(/\.json$/, ".md");

  const source_reports = [];
  const raw = [];

  for (const source of HH_KZ_SOURCES) {
    for (const query of DESIGN_QUERIES) {
      process.stderr.write(`  … ${source.id} · ${query}\n`);
      const result = await searchHhSource(source, query, { useApi: true, period: opts.days });
      const tagged = result.items.map((item) => ({
        ...item,
        source: source.id,
        source_url: result.url,
        original_url: item.url,
        search_query: query,
      }));
      source_reports.push({
        source: source.id,
        query,
        method: result.method,
        ok: result.ok !== false,
        count: tagged.length,
        error: result.error || result.api_error || null,
      });
      raw.push(...tagged);
    }
  }

  const deduped = dedupeHhItems(raw);
  const kzCompany = { region: "KZ", ruCore: true };

  let design = deduped
    .filter((j) => isDesignTitle(j.title, j.company || ""))
    .filter((j) => !checkVacancyBlacklist({ title: j.title, company: j.company, description: j.description }).blocked)
    .filter((j) => withinDays(j.published_at, opts.days))
    .map((j) =>
      annotateKzJob(
        {
          company: j.company,
          title: j.title,
          url: j.url,
          location: j.location,
          remote: /remote|удал/i.test(`${j.title} ${j.location || ""} ${j.description || ""}`),
          published_at: j.published_at,
          publication_date: j.publication_date,
          source: j.source_url,
          source_type: j.source_type,
          description: j.description,
        },
        kzCompany,
      ),
    );

  design.sort((a, b) => kzJobSortKey(a, kzCompany) - kzJobSortKey(b, kzCompany));

  const applyable_jobs = design.filter((j) => isKzChannelApplyable(j.kz_eligibility));
  const excluded_jobs = design.filter((j) => !isKzChannelApplyable(j.kz_eligibility));

  const artifact = {
    date,
    generated_at: new Date().toISOString(),
    mechanic: "1-kz",
    channel: "KZ",
    days_window: opts.days,
    sources: HH_KZ_SOURCES,
    source_reports,
    raw_total: deduped.length,
    design_total: design.length,
    applyable_total: applyable_jobs.length,
    excluded_total: excluded_jobs.length,
    include_kz_excluded: opts.includeExcluded,
    jobs: opts.includeExcluded ? design : applyable_jobs,
    applyable_jobs,
    excluded_jobs,
  };

  if (opts.dryRun) {
    console.log(JSON.stringify({ summary: { ...artifact, source_reports: artifact.source_reports.slice(0, 5), jobs: artifact.jobs.slice(0, 15) } }, null, 2));
    return;
  }

  mkdirSync(dirname(outJson), { recursive: true });
  writeFileSync(outJson, JSON.stringify(artifact, null, 2));
  writeFileSync(outMd, buildMarkdown(artifact));

  console.log(`Wrote ${outJson}`);
  console.log(`Wrote ${outMd}`);
  console.log(
    `KZ hh: ${artifact.applyable_total} applyable / ${artifact.design_total} design / ${artifact.raw_total} raw`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
