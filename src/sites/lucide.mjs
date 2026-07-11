import { GithubArchiveSite } from "../site-base.mjs";

export default new GithubArchiveSite({
  id: "lucide",
  name: "Lucide",
  website: "https://lucide.dev/",
  owner: "lucide-icons",
  repo: "lucide",
  branch: "main",
  includeDirs: ["icons/"],
  license: "ISC",
  licenseUrl: "https://lucide.dev/license"
});
