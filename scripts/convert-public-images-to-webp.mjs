import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const repoRoot = process.cwd();
const publicDir = path.join(repoRoot, "public");

const INPUT_EXTS = new Set([".png", ".jpg", ".jpeg"]);
const OUTPUT_EXT = ".webp";
const WEBP_QUALITY = 75;

async function* walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const ent of entries) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      yield* walk(p);
    } else if (ent.isFile()) {
      yield p;
    }
  }
}

async function convertPublicImages() {
  const changed = [];

  for await (const filePath of walk(publicDir)) {
    const ext = path.extname(filePath).toLowerCase();
    if (!INPUT_EXTS.has(ext)) continue;

    const outPath = filePath.replace(new RegExp(`${ext}$`, "i"), OUTPUT_EXT);

    // Convert even if output exists: we want determinism.
    await sharp(filePath).webp({ quality: WEBP_QUALITY }).toFile(outPath);

    // Delete original (user selected delete) to guarantee "webp-only" usage.
    await fs.unlink(filePath);

    changed.push({ from: filePath, to: outPath });
  }

  return changed;
}

const TEXT_EXTS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
  ".md",
  ".mdx",
  ".html",
  ".css",
  ".scss",
  ".sass",
  ".less",
]);

function replacePngJpgToWebpInText(input) {
  // Replace file extension inside string literals: ".../something.webp" -> ".../something.webp"
  // Keeps quote style.
  return input.replace(
    /(["'`])([^"'`]*?)\.(png|jpe?g)\1/g,
    (_m, q, base) => `${q}${base}${OUTPUT_EXT}${q}`,
  );
}

async function updateCodeReferences() {
  const filesToUpdate = [];

  async function collectFiles(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const ent of entries) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        if (["node_modules", ".next", "audits"].includes(ent.name)) continue;
        await collectFiles(p);
      } else if (ent.isFile()) {
        const ext = path.extname(ent.name).toLowerCase();
        if (TEXT_EXTS.has(ext)) filesToUpdate.push(p);
      }
    }
  }

  await collectFiles(repoRoot);

  let changedCount = 0;
  for (const p of filesToUpdate) {
    const buf = await fs.readFile(p, "utf8");
    if (!buf.includes(".png") && !buf.includes(".jpg") && !buf.includes(".jpeg")) continue;

    const out = replacePngJpgToWebpInText(buf);
    if (out !== buf) {
      await fs.writeFile(p, out, "utf8");
      changedCount++;
    }
  }

  return changedCount;
}

async function main() {
  console.log("[webp] Converting public images...");
  const converted = await convertPublicImages();
  console.log(`[webp] Converted ${converted.length} files`);

  console.log("[webp] Updating code references...");
  const updated = await updateCodeReferences();
  console.log(`[webp] Updated ${updated} files`);
}

await main();

