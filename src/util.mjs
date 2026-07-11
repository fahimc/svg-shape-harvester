import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 140) || "shape";
}

export function parseArgs(argv) {
  const options = {
    all: false,
    sites: [],
    out: "data/shapes.json",
    downloadDir: "downloads",
    limit: 0,
    pageLimit: 0,
    concurrency: 6,
    dryRun: false,
    clean: true
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = () => argv[++index];
    if (arg === "--all") options.all = true;
    else if (arg === "--site") options.sites.push(next());
    else if (arg === "--out") options.out = next();
    else if (arg === "--download-dir") options.downloadDir = next();
    else if (arg === "--limit") options.limit = Number(next());
    else if (arg === "--page-limit") options.pageLimit = Number(next());
    else if (arg === "--concurrency") options.concurrency = Number(next());
    else if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--no-clean") options.clean = false;
    else if (arg === "--help" || arg === "-h") options.help = true;
    else throw new Error(`Unknown argument: ${arg}`);
  }

  return options;
}

export function showHelp(siteIds) {
  console.log(`Usage:
  node src/index.mjs --all [--limit 100] [--page-limit 1000]
  node src/index.mjs --site heroicons --site lucide

Options:
  --all                 Run every scraper.
  --site <id>           Run one scraper. Repeatable.
  --out <path>          Manifest path. Default: data/shapes.json.
  --download-dir <dir>  SVG output directory. Default: downloads.
  --limit <n>           Per-site item limit for testing. 0 means no limit.
  --page-limit <n>      Per-site crawl page limit for HTML sites. 0 means no limit.
  --concurrency <n>     Concurrent downloads. Default: 6.
  --dry-run             Discover metadata without writing SVG files.
  --no-clean            Keep existing files in the download directory.

Sites:
  ${siteIds.join(", ")}
`);
}

export async function fetchText(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 (compatible; svg-shape-harvester/1.0; +https://github.com/fahimc/svg-shape-harvester)",
      "accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/svg+xml,*/*;q=0.8",
      ...options.headers
    },
    redirect: "follow"
  });
  if (!response.ok) throw new Error(`GET ${url} failed: ${response.status}`);
  return response.text();
}

export async function fetchBuffer(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 (compatible; svg-shape-harvester/1.0; +https://github.com/fahimc/svg-shape-harvester)",
      "accept": "image/svg+xml,application/octet-stream,*/*;q=0.8",
      ...options.headers
    },
    redirect: "follow"
  });
  if (!response.ok) throw new Error(`GET ${url} failed: ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

export function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

export async function writeJson(filePath, value) {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

export async function cleanDir(dirPath) {
  await rm(dirPath, { recursive: true, force: true });
  await mkdir(dirPath, { recursive: true });
}

export async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

export function toPosixPath(filePath) {
  return filePath.split(path.sep).join("/");
}
