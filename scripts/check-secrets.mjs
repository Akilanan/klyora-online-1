import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const tracked = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
  .split("\0")
  .filter(Boolean);

const textExtensions = new Set([
  ".js", ".jsx", ".ts", ".tsx", ".json", ".md", ".yml", ".yaml",
  ".html", ".liquid", ".css", ".scss", ".env", ".example", ".txt", ".sql",
]);

const secretPatterns = [
  { label: "Google API key", pattern: /AIza[0-9A-Za-z_-]{25,}/ },
  { label: "OpenAI-style API key", pattern: /sk-(?:proj-|live-|test-)?[A-Za-z0-9_-]{20,}/ },
  { label: "Anthropic API key", pattern: /sk-ant-[A-Za-z0-9_-]{20,}/ },
  { label: "GitHub token", pattern: /(?:ghp_|gho_|ghu_|ghs_|ghr_|github_pat_)[A-Za-z0-9_]{20,}/ },
  { label: "Private key block", pattern: /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/ },
];

const failures = [];
for (const file of tracked) {
  const ext = file.slice(file.lastIndexOf(".")).toLowerCase();
  if (!textExtensions.has(ext)) continue;
  let content;
  try {
    content = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  for (const item of secretPatterns) {
    if (item.pattern.test(content)) failures.push(`${file}: possible ${item.label}`);
  }
}

for (const file of ["sections/klyora-atelier.liquid", "shopify-section.liquid"]) {
  const content = readFileSync(file, "utf8");
  if (/gemini_api_key|geminiApiKey/i.test(content)) {
    failures.push(`${file}: Gemini credentials must not be emitted by Shopify theme Liquid`);
  }
}

const viteConfig = readFileSync("vite.config.ts", "utf8");
if (/process\.env\.(?:GEMINI_API_KEY|API_KEY)/.test(viteConfig)) {
  failures.push("vite.config.ts: server secrets must not be injected into browser build definitions");
}

if (failures.length) {
  console.error("Security checks failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Security checks passed across ${tracked.length} tracked files.`);
