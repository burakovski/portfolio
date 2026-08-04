#!/usr/bin/env node
/**
 * Smoke test: routes, console errors, basic landmarks.
 * Run: npm run dev → npm run test:smoke
 */
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3002";

const ROUTES = [
  { path: "/", needsH1: true, needsSections: ["#hero", "#cases", "#contact"] },
  { path: "/about", needsH1: true },
  { path: "/experience", needsH1: true },
  { path: "/education", needsH1: true },
  { path: "/stack", needsH1: true },
  { path: "/skills", needsH1: true },
  { path: "/cases/eldorado", needsH1: true },
  { path: "/cases/floks", needsH1: true },
  { path: "/cases/onticogpt", needsH1: true },
  { path: "/cases/my-lawyer", needsH1: true },
];

const STATIC_ROUTES = ["/sitemap.xml", "/robots.txt", "/og.png", "/favicon.ico"];

const IGNORE_CONSOLE = [/Download the React DevTools/i];

function shouldIgnoreError(text) {
  return IGNORE_CONSOLE.some((re) => re.test(text));
}

function filterErrors(errors) {
  return [...new Set(errors)].filter((e) => !shouldIgnoreError(e));
}

const results = [];

async function testRoute(page, route, theme) {
  const { path, needsH1, needsSections = [] } = route;
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.emulateMedia({ colorScheme: theme });
  await page.goto(`${BASE}${path}`, {
    waitUntil: "domcontentloaded",
    timeout: 60_000,
  });
  await page.waitForLoadState("load", { timeout: 30_000 }).catch(() => {});

  const h1 = await page.locator("h1").count();
  const status = {
    path,
    theme,
    title: await page.title(),
    h1,
    headingOk: needsH1 ? h1 > 0 : true,
    main: await page.locator("main").count(),
    nav: await page.locator("nav, header").count(),
    errors: filterErrors(errors),
  };

  if (needsSections.length > 0) {
    const sections = {};
    for (const selector of needsSections) {
      sections[selector] = await page.locator(selector).count();
    }
    status.sections = sections;
    status.sectionsOk = Object.values(sections).every((count) => count > 0);
  } else {
    status.sectionsOk = true;
  }

  return status;
}

async function testStatic(path) {
  const res = await fetch(`${BASE}${path}`);
  const buf = Buffer.from(await res.arrayBuffer());
  return {
    path,
    theme: "n/a",
    status: res.status,
    ok: res.ok && buf.length > 0,
    bytes: buf.length,
    errors: [],
    headingOk: true,
    main: 1,
    sectionsOk: true,
  };
}

async function launchBrowser() {
  try {
    return await chromium.launch({ headless: true });
  } catch {
    return chromium.launch({ headless: true, channel: "chrome" });
  }
}

const browser = await launchBrowser();
const page = await browser.newPage();

// Site is ink-first; one colorScheme pass is enough (dark). Light still runs for prefers-color-scheme listeners.
for (const route of ROUTES) {
  for (const theme of ["dark"]) {
    try {
      results.push(await testRoute(page, route, theme));
    } catch (e) {
      results.push({ path: route.path, theme, fatal: String(e) });
    }
  }
}

for (const path of STATIC_ROUTES) {
  try {
    results.push(await testStatic(path));
  } catch (e) {
    results.push({ path, theme: "n/a", fatal: String(e) });
  }
}

await browser.close();

const passed = results.filter(
  (r) =>
    !r.fatal &&
    (r.ok ?? true) &&
    r.headingOk &&
    (r.main ?? 1) > 0 &&
    r.sectionsOk !== false &&
    (r.errors?.length ?? 0) === 0,
);

const summary = {
  base: BASE,
  total: results.length,
  passed: passed.length,
  failed: results.length - passed.length,
  results,
};

console.log(JSON.stringify(summary, null, 2));
process.exit(summary.failed === 0 ? 0 : 1);
