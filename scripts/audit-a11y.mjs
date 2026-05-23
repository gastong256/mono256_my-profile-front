import { readFile } from "node:fs/promises";

const DEFAULT_BASE_URL = "http://localhost:3000";
const baseUrl = new URL(process.env.BASE_URL ?? DEFAULT_BASE_URL);

// Navigation v1.2.2 contract:
// - Home is the only route that exposes a `<nav aria-label="Sections">`
//   landmark (the desktop ScrollSpyIndex / the mobile MobileTopNav).
// - Sub-pages have only the sticky topbar (logo + back-to-home + contact),
//   which is rendered inside `<header>` without a child `<nav>`.
//   The audit accommodates that by gating the nav-landmark check.
const pages = [
  { path: "/", expectedHeading: "Gastón Gonzalez", requiresNavLandmark: true },
  { path: "/experience", expectedHeading: "Experience" },
  { path: "/technical-work", expectedHeading: "Selected systems" },
  { path: "/about", expectedHeading: "About" },
  { path: "/contact", expectedHeading: "Contact" },
];

function requestUrl(path) {
  return new URL(path, baseUrl).toString();
}

function countMatches(html, pattern) {
  return [...html.matchAll(pattern)].length;
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function stripTags(value) {
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getFirstHeading(html) {
  const match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  return match ? stripTags(match[1]) : "";
}

function hasLabelFor(html, fieldId) {
  return new RegExp(`<label\\b[^>]*for=["']${fieldId}["']`, "i").test(html);
}

function auditPage({ path, expectedHeading, requiresNavLandmark }, html) {
  const failures = [];
  const mainCount = countMatches(html, /<main\b/gi);
  const h1Count = countMatches(html, /<h1\b/gi);
  const heading = getFirstHeading(html);

  if (mainCount !== 1) {
    failures.push(`expected exactly one <main>, found ${mainCount}`);
  }

  if (h1Count !== 1) {
    failures.push(`expected exactly one <h1>, found ${h1Count}`);
  }

  if (!heading.includes(expectedHeading)) {
    failures.push(
      `expected h1 to include "${expectedHeading}", received "${heading || "missing"}"`
    );
  }

  if (!/<header\b/i.test(html)) {
    failures.push("missing header landmark");
  }

  const hasNav = /<nav\b/i.test(html);
  if (requiresNavLandmark && !hasNav) {
    failures.push("missing nav landmark");
  }

  if (
    requiresNavLandmark &&
    !/<nav\b[^>]*aria-label=["']Sections["']/i.test(html)
  ) {
    failures.push('missing <nav aria-label="Sections"> on Home');
  }

  if (!/<footer\b/i.test(html)) {
    failures.push("missing footer landmark");
  }

  if (!/href=["']#main["']/i.test(html)) {
    failures.push("missing skip link targeting #main");
  }

  if (/tabindex=["']?(?:[1-9]\d*)["']?/i.test(html)) {
    failures.push("positive tabindex found");
  }

  if (path === "/contact") {
    for (const fieldId of ["name", "email", "subject", "message"]) {
      if (!hasLabelFor(html, fieldId)) {
        failures.push(`missing visible label for #${fieldId}`);
      }
    }

    if (!/id=["']contact-feedback["']/i.test(html)) {
      failures.push("missing contact feedback region");
    }

    if (!/aria-live=["']polite["']/i.test(html)) {
      failures.push("missing polite contact status announcement");
    }
  }

  return failures;
}

async function fetchHtml(path) {
  const response = await fetch(requestUrl(path), { redirect: "manual" });
  assert(
    response.status >= 200 && response.status < 300,
    `Expected ${path} to return 2xx, received ${response.status}.`
  );

  const contentType = response.headers.get("content-type") ?? "";
  assert(
    contentType.includes("text/html"),
    `Expected ${path} to return text/html, received ${contentType || "no content-type"}.`
  );

  return response.text();
}

async function auditGlobalCss() {
  const css = await readFile("src/app/globals.css", "utf8");
  const failures = [];

  if (/:\s*(?:focus|focus-visible)[^{]*{[^}]*outline\s*:\s*none/i.test(css)) {
    failures.push("global CSS suppresses focus outlines without a replacement");
  }

  if (!/\.skip-link/i.test(css)) {
    failures.push("global CSS does not define skip-link");
  }

  if (!/focus-visible/i.test(css)) {
    failures.push("global CSS does not include focus-visible rules");
  }

  if (!/prefers-reduced-motion:\s*reduce/i.test(css)) {
    failures.push("global CSS does not include reduced-motion handling");
  }

  return failures;
}

const failures = [];

for (const page of pages) {
  try {
    const html = await fetchHtml(page.path);
    const pageFailures = auditPage(page, html);

    if (pageFailures.length > 0) {
      for (const failure of pageFailures) {
        failures.push(`${page.path}: ${failure}`);
      }
      console.error(`FAIL ${page.path} ${pageFailures.join("; ")}`);
    } else {
      console.log(`PASS ${page.path}`);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    failures.push(`${page.path}: ${message}`);
    console.error(`FAIL ${page.path} ${message}`);
  }
}

const cssFailures = await auditGlobalCss();
if (cssFailures.length > 0) {
  for (const failure of cssFailures) {
    failures.push(`global CSS: ${failure}`);
  }
  console.error(`FAIL global CSS ${cssFailures.join("; ")}`);
} else {
  console.log("PASS global CSS");
}

if (failures.length > 0) {
  console.error("\nAccessibility validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(
  `\nPractical accessibility validation passed against ${baseUrl.origin}.`
);
