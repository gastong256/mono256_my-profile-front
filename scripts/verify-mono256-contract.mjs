import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

const requiredFiles = [
  "docs/design-system/README.md",
  "docs/design-system/VISUAL_CONTRACT.md",
  "docs/design-system/TOKENS_AND_THEME.md",
  "docs/design-system/TOKEN_REFERENCE.md",
  "docs/design-system/COMPONENT_RULES.md",
  "docs/design-system/CONTENT_AND_CLAIMS.md",
  "docs/design-system/CONTENT_REFERENCE.md",
  "docs/design-system/CLAIMS_AUDIT.md",
  "docs/design-system/ROUTE_CONTRACT.md",
  "docs/design-system/IMPLEMENTATION_BRIEF.md",
  "docs/design-system/QA_CHECKLIST.md",
  "docs/design-system/FUTURE_BACKLOG.md",
];

const scanRoots = ["README.md", "docs/design-system"];
const forbiddenPatterns = [
  new RegExp("\\." + "ai-local"),
  new RegExp("\\." + ["co", "dex"].join("")),
  new RegExp(["AG", "ENTS"].join("") + "\\.md"),
  new RegExp("design" + "-handoff"),
  new RegExp("mono256-design-system" + "-handoff"),
  new RegExp("Canonical full " + "reference", "i"),
  new RegExp("Source of truth " + "\\(visual\\)", "i"),
];

const requiredText = [
  "Deep prussian, restrained gold, technical typography",
  "Terminal as language and rhythm, not decoration",
  "docs/design-system/*` is the official committed contract",
  "src/styles/*",
  "src/content/*",
  "Tailwind v4",
  "hello@gastong256.dev",
  "https://github.com/gastong256",
  "https://www.linkedin.com/in/gastongonzalez256",
  "Do not present Santander as current employment",
  "Do not copy preview HTML",
  "v1.1.1 navigation model is accepted",
  "Navigation Model Patch v1.2 is future backlog only",
];

const errors = [];

for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) {
    errors.push(`Missing required file: ${file}`);
  }
}

function collectFiles(path) {
  const absolute = join(root, path);
  if (!existsSync(absolute)) return [];
  const stat = statSync(absolute);
  if (stat.isFile()) return [path];
  return readdirSync(absolute).flatMap((entry) =>
    collectFiles(join(path, entry))
  );
}

const scannedFiles = scanRoots.flatMap(collectFiles);
const corpus = scannedFiles
  .map((file) => {
    const text = readFileSync(join(root, file), "utf8");
    for (const pattern of forbiddenPatterns) {
      if (pattern.test(text)) {
        errors.push(
          `Forbidden local-workflow reference in ${file}: ${pattern}`
        );
      }
    }
    return text;
  })
  .join("\n");

for (const text of requiredText) {
  if (!corpus.includes(text)) {
    errors.push(`Missing required contract text: ${text}`);
  }
}

if (errors.length > 0) {
  console.error("Mono256 contract verification failed:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log(
  `Mono256 contract verification passed (${requiredFiles.length} files, ${scannedFiles.length} scanned).`
);
