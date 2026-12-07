import { execSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

// Build-time validation stamp: commit + date baked into the colophon.
// The gates line is a repo constant, honest for every release that follows
// the registry-portfolio gate rule (gates run before every push).
let sha = process.env.GITHUB_SHA ? process.env.GITHUB_SHA.slice(0, 7) : "dev";
try {
  sha = execSync("git rev-parse --short HEAD").toString().trim();
} catch {
  /* no git — keep fallback */
}
const date = new Date().toISOString().slice(0, 10);
mkdirSync("src/generated", { recursive: true });
writeFileSync(
  "src/generated/buildStamp.json",
  JSON.stringify({ sha, date }, null, 2) + "\n",
);
console.log("build stamp:", sha, date);
