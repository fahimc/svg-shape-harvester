import { GithubArchiveSite } from "../site-base.mjs";

export default new GithubArchiveSite({
  id: "octicons",
  name: "Octicons",
  website: "https://primer.style/foundations/icons",
  owner: "primer",
  repo: "octicons",
  branch: "main",
  includeDirs: ["icons/"],
  license: "MIT",
  licenseUrl: "https://github.com/primer/octicons/blob/main/LICENSE"
});
