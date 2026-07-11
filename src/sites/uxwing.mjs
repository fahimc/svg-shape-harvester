import { HtmlCrawlerSite } from "../site-base.mjs";

export default new HtmlCrawlerSite({
  id: "uxwing",
  name: "UXWing",
  website: "https://uxwing.com/",
  license: "Free personal and commercial use; no attribution required",
  licenseUrl: "https://uxwing.com/license/",
  startUrls: ["https://uxwing.com/"],
  allowedHosts: ["uxwing.com", "www.uxwing.com"],
  pageUrlPatterns: [
    /^https:\/\/(?:www\.)?uxwing\.com\/(?:$|[^?#]+-icon\/|category\/|tag\/|page\/\d+)/i
  ],
  svgUrlPatterns: [
    /^https:\/\/(?:www\.)?uxwing\.com\/wp-content\/themes\/uxwing\/download\/.+\.svg(?:\?.*)?$/i,
    /^https:\/\/(?:www\.)?uxwing\.com\/wp-content\/uploads\/.+\.svg(?:\?.*)?$/i
  ]
});
