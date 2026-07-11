import { HtmlCrawlerSite } from "../site-base.mjs";

export default new HtmlCrawlerSite({
  id: "publicdomainvectors",
  name: "Public Domain Vectors",
  website: "https://publicdomainvectors.org/",
  license: "Public domain",
  licenseUrl: "https://publicdomainvectors.org/en/about",
  startUrls: ["https://publicdomainvectors.org/"],
  allowedHosts: ["publicdomainvectors.org", "www.publicdomainvectors.org"],
  pageUrlPatterns: [
    /^https:\/\/(?:www\.)?publicdomainvectors\.org\/(?:$|en\/(?:free-clipart|public-domain-clip-art|search|tag|browse|[a-z0-9-]+))/i
  ],
  svgUrlPatterns: [
    /^https:\/\/(?:www\.)?publicdomainvectors\.org\/photos\/.+\.svg(?:\?.*)?$/i,
    /^https:\/\/(?:www\.)?publicdomainvectors\.org\/download\.php\?.*format=svg/i
  ]
});
