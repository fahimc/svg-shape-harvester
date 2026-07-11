import { HtmlCrawlerSite } from "../site-base.mjs";

export default new HtmlCrawlerSite({
  id: "freesvg",
  name: "FreeSVG.org",
  website: "https://freesvg.org/",
  license: "CC0 / public domain",
  licenseUrl: "https://freesvg.org/pages/about",
  startUrls: ["https://freesvg.org/"],
  allowedHosts: ["freesvg.org", "www.freesvg.org"],
  pageUrlPatterns: [
    /^https:\/\/(?:www\.)?freesvg\.org\/(?:$|[a-z0-9-]+(?:\/)?$|\?page=\d+)/i
  ],
  svgUrlPatterns: [
    /^https:\/\/(?:www\.)?freesvg\.org\/img\/.+\.svg(?:\?.*)?$/i,
    /^https:\/\/(?:www\.)?freesvg\.org\/storage\/img\/.+\.svg(?:\?.*)?$/i,
    /^https:\/\/(?:www\.)?freesvg\.org\/download\/\d+(?:\?.*)?$/i
  ]
});
