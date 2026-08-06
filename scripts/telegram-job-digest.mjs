#!/usr/bin/env node
/**
 * Post New Job digest to Telegram forum topic.
 *
 * Chat: TELEGRAM_CHAT_ID (default group with -1004366676583)
 * Topic: TELEGRAM_JOB_DIGEST_TOPIC_ID (default 265 = «New Job»)
 * Bot:  TELEGRAM_ANALYTICS_BOT_TOKEN
 *
 * Usage:
 *   node --env-file=../eskviz-landing/.env.local scripts/telegram-job-digest.mjs --file job-search-daily/2026-08-07.md
 *   node --env-file=… scripts/telegram-job-digest.mjs --stdin < digest.txt
 *   node --env-file=… scripts/telegram-job-digest.mjs --dry-run --file …
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const DEFAULT_TOPIC_ID = 265;

function usage() {
  console.error(`Usage:
  node scripts/telegram-job-digest.mjs --file <path.md>
  node scripts/telegram-job-digest.mjs --stdin
  … --dry-run`);
  process.exit(1);
}

function extractTelegramList(md) {
  const marker = "## List (Telegram)";
  const i = md.indexOf(marker);
  if (i === -1) {
    // whole file is the message body
    return md.trim();
  }
  const rest = md.slice(i + marker.length);
  const nextHeading = rest.search(/\n##\s/);
  const block = (nextHeading === -1 ? rest : rest.slice(0, nextHeading)).trim();
  return block;
}

function parseArgs(argv) {
  const opts = { file: null, stdin: false, dryRun: false };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--file") opts.file = argv[++i];
    else if (a === "--stdin") opts.stdin = true;
    else if (a === "--dry-run") opts.dryRun = true;
    else usage();
  }
  if (!opts.file && !opts.stdin) usage();
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv);
  const token = process.env.TELEGRAM_ANALYTICS_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const topicRaw =
    process.env.TELEGRAM_JOB_DIGEST_TOPIC_ID?.trim() || String(DEFAULT_TOPIC_ID);
  const topicId = Number(topicRaw);

  if (!token || !chatId) {
    console.error("Need TELEGRAM_ANALYTICS_BOT_TOKEN and TELEGRAM_CHAT_ID");
    process.exit(1);
  }
  if (!Number.isFinite(topicId)) {
    console.error("Invalid TELEGRAM_JOB_DIGEST_TOPIC_ID");
    process.exit(1);
  }

  let raw;
  if (opts.stdin) {
    raw = readFileSync(0, "utf8");
  } else {
    raw = readFileSync(resolve(opts.file), "utf8");
  }

  const text = extractTelegramList(raw);
  if (!text) {
    console.error("Empty message body");
    process.exit(1);
  }

  // Telegram message limit ~4096
  if (text.length > 4000) {
    console.error(`Message too long (${text.length}). Split or shorten.`);
    process.exit(1);
  }

  if (opts.dryRun) {
    console.log("--- dry-run ---");
    console.log(`chat=${chatId} topic=${topicId}`);
    console.log(text);
    return;
  }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      message_thread_id: topicId,
      text,
      disable_web_page_preview: true,
    }),
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.ok) {
    console.error("sendMessage failed:", JSON.stringify(body, null, 2));
    process.exit(1);
  }

  console.log("Posted to New Job topic", topicId, "message_id=", body.result?.message_id);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
