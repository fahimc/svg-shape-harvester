import { GithubArchiveSite } from "../site-base.mjs";

export default new GithubArchiveSite({
  id: "iconoir",
  name: "Iconoir",
  website: "https://iconoir.com/",
  owner: "iconoir-icons",
  repo: "iconoir",
  branch: "main",
  includeDirs: ["icons/"],
  license: "MIT",
  licenseUrl: "https://github.com/iconoir-icons/iconoir/blob/main/LICENSE"
});
