import { GithubArchiveSite } from "../site-base.mjs";

export default new GithubArchiveSite({
  id: "feather-icons",
  name: "Feather Icons",
  website: "https://feathericons.com/",
  owner: "feathericons",
  repo: "feather",
  branch: "main",
  includeDirs: ["icons/"],
  license: "MIT",
  licenseUrl: "https://github.com/feathericons/feather/blob/main/LICENSE"
});
