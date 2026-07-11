import { GithubArchiveSite } from "../site-base.mjs";

export default new GithubArchiveSite({
  id: "bootstrap-icons",
  name: "Bootstrap Icons",
  website: "https://icons.getbootstrap.com/",
  owner: "twbs",
  repo: "icons",
  branch: "main",
  includeDirs: ["icons/"],
  license: "MIT",
  licenseUrl: "https://github.com/twbs/icons/blob/main/LICENSE.md"
});
