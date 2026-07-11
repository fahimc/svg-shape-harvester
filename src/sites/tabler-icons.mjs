import { GithubArchiveSite } from "../site-base.mjs";

export default new GithubArchiveSite({
  id: "tabler-icons",
  name: "Tabler Icons",
  website: "https://tabler.io/icons",
  owner: "tabler",
  repo: "tabler-icons",
  branch: "main",
  includeDirs: ["icons/"],
  license: "MIT",
  licenseUrl: "https://github.com/tabler/tabler-icons/blob/main/LICENSE"
});
