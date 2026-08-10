#!/usr/bin/env node
/**
 * Merge Mechanic 1 + Mechanic 2 raw JSON into one deduped artifact.
 *
 * Usage:
 *   node scripts/merge-job-raw.mjs
 *   node scripts/merge-job-raw.mjs --date 2026-08-10 --days 2
 *   node scripts/merge-job-raw.mjs --inputs job-search-daily/a.json,job-search-daily/b.json
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildMergeMarkdown,
  dedupeJobs,
  jobsFromArtifact,
  minskDate,
  sortMergedJobs,
  withinDays,
} from "./lib/job-merge.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));

const DEFAULT_INPUTS = (date) => [
  `job-search-daily/${date}-hh-kz-raw.json`,
  `job-search-daily/${date}-company-by-raw.json`,
  `job-search-daily/${date}-company-kz-raw.json`,
  `job-search-daily/${date}-company-a-raw.json`,
  `job-search-daily/${date}-agent-raw.json`,
];

const OPTIONAL_MISSING = new Set([
  "agent-raw.json",
  "company-a-raw.json",
  "company-kz-raw.json",
  "company-by-raw.json",
  "hh-kz-raw.json",
]);

function usage() {
  console.error(`Usage:
  node scripts/merge-job-raw.mjs [--date YYYY-MM-DD] [--days N] [--inputs a.json,b.json] [--out path] [--include-out-of-window] [--dry-run]

Defaults: date=today (Minsk), days=2, auto inputs for daily pipeline files.`);
  process.exit(1);
}

function parseArgs(argv) {
  const opts = {
    date: minskDate(),
    days: 2,
    inputs: null,
    out: null,
    includeOutOfWindow: false,
    dryRun: false,
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--date") opts.date = argv[++i];
    else if (a === "--days") opts.days = Number(argv[++i]);
    else if (a === "--inputs") opts.inputs = argv[++i].split(",").map((s) => s.trim());
    else if (a === "--out") opts.out = argv[++i];
    else if (a === "--include-out-of-window") opts.includeOutOfWindow = true;
    else if (a === "--dry-run") opts.dryRun = true;
    else usage();
  }
  return opts;
}

function loadArtifact(path) {
  const abs = resolve(process.cwd(), path);
  if (!existsSync(abs)) return null;
  const data = JSON.parse(readFileSync(abs, "utf8"));
  const jobs = jobsFromArtifact(data, path);
  return {
    file: path,
    abs,
    artifact: data,
    mechanic: data.mechanic ?? null,
    channel: data.channel ?? null,
    job_count: jobs.length,
    jobs,
  };
}

function main() {
  const opts = parseArgs(process.argv);
  const inputPaths = opts.inputs || DEFAULT_INPUTS(opts.date);
  const outJson =
    opts.out || resolve(process.cwd(), `job-search-daily/${opts.date}-merged-raw.json`);
  const outMd = outJson.replace(/\.json$/, ".md");

  const inputs = [];
  const inputs_missing = [];
  let allJobs = [];

  for (const rel of inputPaths) {
    const loaded = loadArtifact(rel);
    if (!loaded) {
      const optional = [...OPTIONAL_MISSING].some((suffix) => rel.endsWith(suffix));
      if (optional) inputs_missing.push(rel);
      else inputs_missing.push(`${rel} (expected)`);
      continue;
    }
    inputs.push({
      file: loaded.file,
      mechanic: loaded.mechanic,
      channel: loaded.channel,
      job_count: loaded.job_count,
    });
    allJobs.push(...loaded.jobs);
  }

  const raw_total = allJobs.length;
  const { jobs: deduped, duplicates_removed, duplicate_log } = dedupeJobs(allJobs);

  let inWindow = deduped;
  let skipped_date = 0;
  if (!opts.includeOutOfWindow) {
    inWindow = deduped.filter((j) => withinDays(j.publication_date || j.published_at, opts.days));
    skipped_date = deduped.length - inWindow.length;
  }

  const jobs = sortMergedJobs(inWindow);

  const artifact = {
    date: opts.date,
    generated_at: new Date().toISOString(),
    timezone: "Europe/Minsk",
    days_window: opts.days,
    pipeline_stage: "merge",
    inputs,
    inputs_missing,
    stats: {
      raw_total,
      after_dedupe: deduped.length,
      in_window: jobs.length,
      skipped_date,
      duplicates_removed,
    },
    duplicate_log: duplicate_log.slice(0, 100),
    jobs,
  };

  if (opts.dryRun) {
    console.log(JSON.stringify({ summary: artifact.stats, inputs, inputs_missing, sample: jobs.slice(0, 5) }, null, 2));
    return;
  }

  mkdirSync(dirname(outJson), { recursive: true });
  writeFileSync(outJson, JSON.stringify(artifact, null, 2));
  writeFileSync(outMd, buildMergeMarkdown(artifact));

  console.log(`Wrote ${outJson}`);
  console.log(`Wrote ${outMd}`);
  console.log(
    `Merge: ${artifact.stats.in_window} in window / ${artifact.stats.after_dedupe} deduped / ${artifact.stats.raw_total} raw · dupes removed ${artifact.stats.duplicates_removed}`,
  );
  if (inputs_missing.length) {
    console.log(`Missing inputs: ${inputs_missing.join(", ")}`);
  }
}

main();
