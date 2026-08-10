#!/usr/bin/env node
/**
 * Merge Mechanic 1 + Mechanic 2 raw JSON into one deduped artifact.
 *
 * Dual window (market downturn):
 *   primary  — yesterday + today (--days-primary 2)
 *   backfill — up to 7 days, only jobs NOT in job-search-context history
 *
 * Usage:
 *   node scripts/merge-job-raw.mjs
 *   node scripts/merge-job-raw.mjs --date 2026-08-10 --days-primary 2 --days-backfill 7
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  annotateJobsFreshness,
  buildMergeMarkdown,
  dedupeJobs,
  jobsFromArtifact,
  minskDate,
  sortMergedJobs,
  withinDays,
} from "./lib/job-merge.mjs";
import { isJobInHistory, loadHistoryFromContext, rollingKpiFromArtifacts } from "./lib/job-history.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));

function primaryInputs(date) {
  return [
    `job-search-daily/${date}-hh-kz-raw.json`,
    `job-search-daily/${date}-company-by-raw.json`,
    `job-search-daily/${date}-company-kz-raw.json`,
    `job-search-daily/${date}-company-a-raw.json`,
    `job-search-daily/${date}-agent-raw.json`,
  ];
}

function backfillInputs(date) {
  return [
    `job-search-daily/${date}-hh-kz-backfill-raw.json`,
    `job-search-daily/${date}-company-by-backfill-raw.json`,
    `job-search-daily/${date}-company-kz-backfill-raw.json`,
    `job-search-daily/${date}-company-a-backfill-raw.json`,
  ];
}

function usage() {
  console.error(`Usage:
  node scripts/merge-job-raw.mjs [--date YYYY-MM-DD]
    [--days-primary N] [--days-backfill N] [--days N]
    [--history path] [--inputs a.json,b.json] [--out path]
    [--include-out-of-window] [--dry-run]

Defaults: date=today (Minsk), days-primary=2, days-backfill=7, history=job-search-context.md`);
  process.exit(1);
}

function parseArgs(argv) {
  const opts = {
    date: minskDate(),
    daysPrimary: 2,
    daysBackfill: 7,
    inputs: null,
    out: null,
    historyPath: "job-search-context.md",
    includeOutOfWindow: false,
    dryRun: false,
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--date") opts.date = argv[++i];
    else if (a === "--days") opts.daysPrimary = Number(argv[++i]);
    else if (a === "--days-primary") opts.daysPrimary = Number(argv[++i]);
    else if (a === "--days-backfill") opts.daysBackfill = Number(argv[++i]);
    else if (a === "--history") opts.historyPath = argv[++i];
    else if (a === "--inputs") opts.inputs = argv[++i].split(",").map((s) => s.trim());
    else if (a === "--out") opts.out = argv[++i];
    else if (a === "--include-out-of-window") opts.includeOutOfWindow = true;
    else if (a === "--dry-run") opts.dryRun = true;
    else usage();
  }
  return opts;
}

function loadArtifact(path, search_window) {
  const abs = resolve(process.cwd(), path);
  if (!existsSync(abs)) return null;
  const data = JSON.parse(readFileSync(abs, "utf8"));
  const jobs = jobsFromArtifact(data, path, { search_window });
  return {
    file: path,
    artifact: data,
    mechanic: data.mechanic ?? null,
    channel: data.channel ?? null,
    search_window,
    job_count: jobs.length,
    jobs,
  };
}

function collectInputs(paths, search_window) {
  const inputs = [];
  const missing = [];
  let jobs = [];
  for (const rel of paths) {
    const loaded = loadArtifact(rel, search_window);
    if (!loaded) {
      missing.push(rel);
      continue;
    }
    inputs.push({
      file: loaded.file,
      mechanic: loaded.mechanic,
      channel: loaded.channel,
      search_window,
      job_count: loaded.job_count,
    });
    jobs.push(...loaded.jobs);
  }
  return { inputs, missing, jobs };
}

function main() {
  const opts = parseArgs(process.argv);
  const outJson =
    opts.out || resolve(process.cwd(), `job-search-daily/${opts.date}-merged-raw.json`);
  const outMd = outJson.replace(/\.json$/, ".md");

  const history = loadHistoryFromContext(opts.historyPath);

  let allInputs = [];
  let inputs_missing = [];
  let allJobs = [];

  if (opts.inputs) {
    const c = collectInputs(opts.inputs, "primary");
    allInputs = c.inputs;
    inputs_missing = c.missing;
    allJobs = c.jobs;
  } else {
    const primary = collectInputs(primaryInputs(opts.date), "primary");
    const backfill = collectInputs(backfillInputs(opts.date), "backfill");
    allInputs = [...primary.inputs, ...backfill.inputs];
    inputs_missing = [...primary.missing, ...backfill.missing];
    allJobs = [...primary.jobs, ...backfill.jobs];
  }

  const raw_total = allJobs.length;
  const { jobs: deduped, duplicates_removed, duplicate_log } = dedupeJobs(allJobs);

  let primaryJobs = deduped.filter((j) => j.search_window === "primary");
  let backfillJobs = deduped.filter((j) => j.search_window === "backfill");

  if (!opts.includeOutOfWindow) {
    primaryJobs = primaryJobs.filter((j) =>
      withinDays(j.publication_date || j.published_at, opts.daysPrimary),
    );
    backfillJobs = backfillJobs.filter(
      (j) =>
        withinDays(j.publication_date || j.published_at, opts.daysBackfill) &&
        !isJobInHistory(j, history),
    );
  }

  const merged = [...primaryJobs, ...backfillJobs];
  const withFreshness = annotateJobsFreshness(merged, history);
  const jobs = sortMergedJobs(withFreshness);

  const backfill_new = backfillJobs.length;
  const primary_in_window = primaryJobs.length;
  const skipped_date = deduped.length - primaryJobs.length - backfillJobs.length;

  const rolling_kpi = rollingKpiFromArtifacts("job-search-daily", opts.date, 7);

  const artifact = {
    date: opts.date,
    generated_at: new Date().toISOString(),
    timezone: "Europe/Minsk",
    days_window: { primary: opts.daysPrimary, backfill: opts.daysBackfill },
    pipeline_stage: "merge",
    inputs: allInputs,
    inputs_missing,
    rolling_kpi,
    stats: {
      raw_total,
      after_dedupe: deduped.length,
      primary_in_window,
      backfill_new,
      in_window: jobs.length,
      skipped_date,
      duplicates_removed,
    },
    duplicate_log: duplicate_log.slice(0, 100),
    jobs,
  };

  if (opts.dryRun) {
    console.log(
      JSON.stringify(
        { summary: artifact.stats, rolling_kpi, inputs_missing, sample: jobs.slice(0, 5) },
        null,
        2,
      ),
    );
    return;
  }

  mkdirSync(dirname(outJson), { recursive: true });
  writeFileSync(outJson, JSON.stringify(artifact, null, 2));
  writeFileSync(outMd, buildMergeMarkdown(artifact));

  console.log(`Wrote ${outJson}`);
  console.log(`Wrote ${outMd}`);
  console.log(
    `Merge: ${artifact.stats.in_window} total (${primary_in_window} primary + ${backfill_new} backfill-new) / ${artifact.stats.after_dedupe} deduped / ${raw_total} raw`,
  );
  if (inputs_missing.length) {
    console.log(`Missing inputs: ${inputs_missing.join(", ")}`);
  }
}

main();
