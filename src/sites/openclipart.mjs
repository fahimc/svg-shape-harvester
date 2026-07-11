import { HtmlCrawlerSite } from "../site-base.mjs";

export default new HtmlCrawlerSite({
  id: "openclipart",
  name: "Openclipart",
  website: "https://openclipart.org/",
  license: "CC0 / public domain unless noted",
  licenseUrl: "https://openclipart.org/share",
  startUrls: ["https://openclipart.org/"],
  allowedHosts: ["openclipart.org"],
  pageUrlPatterns: [
    /^https:\/\/openclipart\.org\/(?:$|detail\/\d+\/|search\/|artist\/|collection\/|popular|latest)/i
  ],
  svgUrlPatterns: [
    /^https:\/\/openclipart\.org\/download\/\d+\/.+\.svg(?:\?.*)?$/i,
    /^https:\/\/openclipart\.org\/image\/800px\/svg_to_png\/\d+\/.+\.svg(?:\?.*)?$/i
  ]
});
