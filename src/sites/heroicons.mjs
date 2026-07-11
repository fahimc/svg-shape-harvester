import { GithubArchiveSite } from "../site-base.mjs";

export default new GithubArchiveSite({
  id: "heroicons",
  name: "Heroicons",
  website: "https://heroicons.com/",
  owner: "tailwindlabs",
  repo: "heroicons",
  branch: "master",
  includeDirs: ["optimized/"],
  license: "MIT",
  licenseUrl: "https://github.com/tailwindlabs/heroicons/blob/master/LICENSE"
});
