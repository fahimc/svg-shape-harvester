import { HtmlCrawlerSite } from "../site-base.mjs";

export default new HtmlCrawlerSite({
  id: "tibbixel",
  name: "Tibbixel",
  website: "https://tibbixel.com/",
  license: "Free personal and commercial use license",
  licenseUrl: "https://tibbixel.com/license",
  startUrls: [
    "https://tibbixel.com/",
    "https://tibbixel.com/new.php",
    "https://tibbixel.com/popular_svg.php"
  ],
  allowedHosts: ["tibbixel.com", "www.tibbixel.com"],
  pageUrlPatterns: [
    /^https:\/\/(?:www\.)?tibbixel\.com\/(?:$|search(?:\.php)?|popular_svg\.php|new\.php|free_svg\/|download_svg\/|image\/|tag\/|category\/)/i
  ],
  svgUrlPatterns: [
    /^https:\/\/(?:www\.)?tibbixel\.com\/.+\.svg(?:\?.*)?$/i,
    /^https:\/\/(?:www\.)?tibbixel\.com\/download\/.+(?:format=svg|svg)/i
  ],
  inferSvgUrls(html, pageUrl) {
    const match = html.match(/var\s+imageId\s*=\s*['"](\d+)['"]/i);
    if (!match) return [];
    return [{
      url: `https://tibbixel.com/files/svg/${match[1]}.svg`,
      label: new URL(pageUrl).pathname.split("/").filter(Boolean).pop()
    }];
  }
});
