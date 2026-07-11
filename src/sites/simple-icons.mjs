import { GithubArchiveSite } from "../site-base.mjs";

export default new GithubArchiveSite({
  id: "simple-icons",
  name: "Simple Icons",
  website: "https://simpleicons.org/",
  owner: "simple-icons",
  repo: "simple-icons",
  branch: "develop",
  includeDirs: ["icons/"],
  license: "CC0-1.0",
  licenseUrl: "https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md"
});
