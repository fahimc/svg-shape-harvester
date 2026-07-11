import AdmZip from "adm-zip";
import * as cheerio from "cheerio";
import pLimit from "p-limit";
import { mkdir, mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  fetchBuffer,
  fetchText,
  sha256,
  slugify,
  toPosixPath
} from "./util.mjs";

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolute));
    else files.push(absolute);
  }
  return files;
}

function inferTags(relativePath) {
  return relativePath
    .split(/[\\/]/)
    .slice(0, -1)
    .map((part) => slugify(part))
    .filter(Boolean);
}

export class GithubArchiveSite {
  constructor(config) {
    this.config = config;
  }

  async run(options) {
    const branch = this.config.branch || "main";
    const archiveUrl = `https://codeload.github.com/${this.config.owner}/${this.config.repo}/zip/refs/heads/${branch}`;
    const archive = await fetchBuffer(archiveUrl);
    const tmp = await mkdtemp(path.join(tmpdir(), `${this.config.id}-`));

    try {
      const zip = new AdmZip(archive);
      zip.extractAllTo(tmp, true);
      const root = (await readdir(tmp, { withFileTypes: true })).find((entry) => entry.isDirectory());
      if (!root) throw new Error(`Could not find extracted root for ${this.config.id}`);

      const rootPath = path.join(tmp, root.name);
      const allFiles = await walk(rootPath);
      const includeDirs = this.config.includeDirs || ["."];
      const exclude = this.config.exclude || [];
      const svgFiles = allFiles
        .filter((file) => file.toLowerCase().endsWith(".svg"))
        .map((file) => ({
          absolute: file,
          relative: toPosixPath(path.relative(rootPath, file))
        }))
        .filter(({ relative }) => includeDirs.some((dir) => dir === "." || relative.startsWith(dir)))
        .filter(({ relative }) => !exclude.some((fragment) => relative.includes(fragment)));

      const selected = options.limit ? svgFiles.slice(0, options.limit) : svgFiles;
      const siteDir = path.join(options.downloadDir, this.config.id);
      await mkdir(siteDir, { recursive: true });
      const records = [];

      for (const item of selected) {
        const buffer = await fetchBuffer(`file://${item.absolute}`).catch(async () => {
          const { readFile } = await import("node:fs/promises");
          return readFile(item.absolute);
        });
        const name = path.basename(item.relative, ".svg");
        const localName = `${slugify(item.relative.replace(/\.svg$/i, ""))}.svg`;
        const localPath = path.join(siteDir, localName);
        if (!options.dryRun) await writeFile(localPath, buffer);

        records.push({
          id: `${this.config.id}:${slugify(item.relative.replace(/\.svg$/i, ""))}`,
          source: this.config.id,
          sourceName: this.config.name,
          name,
          tags: inferTags(item.relative),
          license: this.config.license,
          licenseUrl: this.config.licenseUrl,
          website: this.config.website,
          originalUrl: `https://raw.githubusercontent.com/${this.config.owner}/${this.config.repo}/${branch}/${item.relative}`,
          localPath: toPosixPath(localPath),
          bytes: buffer.length,
          sha256: sha256(buffer)
        });
      }

      return records;
    } finally {
      await rm(tmp, { recursive: true, force: true });
    }
  }
}

export class HtmlCrawlerSite {
  constructor(config) {
    this.config = config;
  }

  async run(options) {
    const queue = [...this.config.startUrls];
    const visited = new Set();
    const svgUrls = new Map();
    const pageLimit = options.pageLimit || Number.POSITIVE_INFINITY;
    const siteDir = path.join(options.downloadDir, this.config.id);
    await mkdir(siteDir, { recursive: true });

    while (queue.length > 0 && visited.size < pageLimit) {
      const pageUrl = queue.shift();
      if (!pageUrl || visited.has(pageUrl)) continue;
      visited.add(pageUrl);

      let html;
      try {
        html = await fetchText(pageUrl);
      } catch (error) {
        console.warn(`[${this.config.id}] skipped ${pageUrl}: ${error.message}`);
        continue;
      }

      const $ = cheerio.load(html);
      $("a[href], img[src], source[src]").each((_, node) => {
        const raw = $(node).attr("href") || $(node).attr("src");
        if (!raw) return;
        const absolute = new URL(raw, pageUrl).toString().replace(/#.*$/, "");
        if (this.isSvgUrl(absolute)) {
          const label = $(node).attr("title") || $(node).attr("alt") || $(node).text() || path.basename(new URL(absolute).pathname, ".svg");
          svgUrls.set(absolute, label.trim());
        } else if (this.shouldFollowPage(absolute) && !visited.has(absolute) && queue.length < 50000) {
          queue.push(absolute);
        }
      });

      for (const selector of this.config.extraSvgSelectors || []) {
        $(selector).each((_, node) => {
          const raw = $(node).attr("href") || $(node).attr("src");
          if (!raw) return;
          const absolute = new URL(raw, pageUrl).toString();
          svgUrls.set(absolute, path.basename(new URL(absolute).pathname, ".svg"));
        });
      }

      for (const inferred of this.config.inferSvgUrls?.(html, pageUrl, $) || []) {
        svgUrls.set(inferred.url, inferred.label || path.basename(new URL(inferred.url).pathname, ".svg"));
      }
    }

    const selected = Array.from(svgUrls.entries()).slice(0, options.limit || undefined);
    const limit = pLimit(options.concurrency);
    const records = await Promise.all(selected.map(([url, label]) => limit(async () => {
      const buffer = await fetchBuffer(url);
      const urlPath = new URL(url).pathname;
      const name = label || path.basename(urlPath, ".svg");
      const localName = `${slugify(`${path.dirname(urlPath)}-${path.basename(urlPath, ".svg")}`)}.svg`;
      const localPath = path.join(siteDir, localName);
      if (!options.dryRun) await writeFile(localPath, buffer);
      return {
        id: `${this.config.id}:${slugify(urlPath)}`,
        source: this.config.id,
        sourceName: this.config.name,
        name,
        tags: this.tagsFromUrl(url),
        license: this.config.license,
        licenseUrl: this.config.licenseUrl,
        website: this.config.website,
        originalUrl: url,
        localPath: toPosixPath(localPath),
        bytes: buffer.length,
        sha256: sha256(buffer)
      };
    })));

    return records;
  }

  isSvgUrl(url) {
    return this.config.svgUrlPatterns.some((pattern) => pattern.test(url));
  }

  shouldFollowPage(url) {
    try {
      const parsed = new URL(url);
      if (!this.config.allowedHosts.includes(parsed.hostname)) return false;
      return this.config.pageUrlPatterns.some((pattern) => pattern.test(url));
    } catch {
      return false;
    }
  }

  tagsFromUrl(url) {
    return new URL(url).pathname
      .split("/")
      .slice(0, -1)
      .map((part) => slugify(part))
      .filter(Boolean)
      .filter((part) => !["img", "images", "svg", "download"].includes(part));
  }
}
