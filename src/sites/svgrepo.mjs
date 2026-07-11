import { HtmlCrawlerSite } from "../site-base.mjs";

export default new HtmlCrawlerSite({
  id: "svgrepo",
  name: "SVG Repo",
  website: "https://www.svgrepo.com/",
  license: "Mixed open licenses; inspect per-shape page",
  licenseUrl: "https://www.svgrepo.com/page/licensing/",
  startUrls: ["https://www.svgrepo.com/vectors/"],
  allowedHosts: ["www.svgrepo.com", "svgrepo.com"],
  pageUrlPatterns: [
    /^https:\/\/(?:www\.)?svgrepo\.com\/(?:$|vectors\/|collection\/|svg\/\d+\/|author\/|page\/\d+)/i
  ],
  svgUrlPatterns: [
    /^https:\/\/(?:www\.)?svgrepo\.com\/download\/\d+\/.+\.svg(?:\?.*)?$/i,
    /^https:\/\/(?:www\.)?svgrepo\.com\/show\/\d+\/.+\.svg(?:\?.*)?$/i
  ]
});
