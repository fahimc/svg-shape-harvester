import { GithubArchiveSite } from "../site-base.mjs";

export default new GithubArchiveSite({
  id: "game-icons",
  name: "Game-icons.net",
  website: "https://game-icons.net/",
  owner: "game-icons",
  repo: "icons",
  branch: "master",
  includeDirs: ["."],
  license: "CC BY 3.0 / public domain for selected icons",
  licenseUrl: "https://game-icons.net/faq.html"
});
