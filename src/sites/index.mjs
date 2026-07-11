export const siteModules = {
  "bootstrap-icons": () => import("./bootstrap-icons.mjs"),
  freesvg: () => import("./freesvg.mjs"),
  "feather-icons": () => import("./feather-icons.mjs"),
  "game-icons": () => import("./game-icons.mjs"),
  heroicons: () => import("./heroicons.mjs"),
  iconoir: () => import("./iconoir.mjs"),
  lucide: () => import("./lucide.mjs"),
  openclipart: () => import("./openclipart.mjs"),
  "phosphor-icons": () => import("./phosphor-icons.mjs"),
  publicdomainvectors: () => import("./publicdomainvectors.mjs"),
  "remix-icon": () => import("./remix-icon.mjs"),
  octicons: () => import("./octicons.mjs"),
  "simple-icons": () => import("./simple-icons.mjs"),
  svgrepo: () => import("./svgrepo.mjs"),
  "tabler-icons": () => import("./tabler-icons.mjs"),
  tibbixel: () => import("./tibbixel.mjs"),
  uxwing: () => import("./uxwing.mjs")
};

export async function loadSites(ids) {
  const sites = [];
  for (const id of ids) {
    const loader = siteModules[id];
    if (!loader) throw new Error(`Unknown site "${id}". Known sites: ${Object.keys(siteModules).join(", ")}`);
    const mod = await loader();
    sites.push(mod.default);
  }
  return sites;
}
