#!/usr/bin/env node
import { cleanDir, parseArgs, showHelp, writeJson } from "./util.mjs";
import { loadSites, siteModules } from "./sites/index.mjs";

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const siteIds = Object.keys(siteModules);

  if (options.help || (!options.all && options.sites.length === 0)) {
    showHelp(siteIds);
    process.exit(options.help ? 0 : 1);
  }

  const selectedIds = options.all ? siteIds : options.sites;
  const sites = await loadSites(selectedIds);
  if (options.clean) await cleanDir(options.downloadDir);

  const manifest = {
    generatedAt: new Date().toISOString(),
    options: {
      sites: selectedIds,
      limit: options.limit,
      pageLimit: options.pageLimit,
      dryRun: options.dryRun,
      clean: options.clean
    },
    count: 0,
    shapes: []
  };

  for (const site of sites) {
    const siteId = site.config.id;
    const startedAt = Date.now();
    console.log(`[${siteId}] starting`);
    try {
      const records = await site.run(options);
      manifest.shapes.push(...records);
      manifest.count = manifest.shapes.length;
      console.log(`[${siteId}] ${records.length} shapes in ${Math.round((Date.now() - startedAt) / 1000)}s`);
    } catch (error) {
      console.error(`[${siteId}] failed: ${error.stack || error.message}`);
      manifest.shapes.push({
        id: `${siteId}:error`,
        source: siteId,
        sourceName: site.config.name,
        error: error.message
      });
    }
  }

  manifest.count = manifest.shapes.filter((shape) => !shape.error).length;
  await writeJson(options.out, manifest);
  console.log(`Wrote ${manifest.count} shape records to ${options.out}`);
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exit(1);
});
