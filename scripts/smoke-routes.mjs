import { deepStrictEqual } from "node:assert/strict";

const DEFAULT_BASE_URL = "http://localhost:3000";
const baseUrl = new URL(process.env.BASE_URL ?? DEFAULT_BASE_URL);

const redirectStatuses = new Set([301, 302, 303, 307, 308]);

const projects = [
  { slug: "asienta-sic", title: "ASIENTA", featured: true },
  { slug: "llm-integration-api", title: "LLM Integration API", featured: true },
  { slug: "egresado", title: "Egresado", featured: true },
  { slug: "mono256-my-profile", title: "Mono256" },
  { slug: "backend-golden-paths", title: "Backend Golden Paths" },
];

const templateSlugs = ["fastapi-base-template", "django-drf-base-template"];

const checks = [
  { name: "home", path: "/", type: "ok", validate: checkHome },
  { name: "hero artwork", path: "/technology-sprite.webp", type: "webp" },
  { name: "experience", path: "/experience", type: "ok" },
  {
    name: "projects",
    path: "/projects",
    type: "ok",
    validate: (html) => checkProjectLinks(linksIn(html), projects),
  },
  ...projects.map(({ slug, title }) => ({
    name: "project detail",
    path: `/projects/${slug}`,
    type: "ok",
    validate(html) {
      const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
      assert(
        heading?.replace(/<[^>]*>/g, "").trim() === title,
        `Expected heading "${title}".`
      );
      assert(
        linksIn(html).includes("/projects"),
        "Missing link back to projects."
      );
    },
  })),
  ...templateSlugs.map((slug) => ({
    name: "template redirect",
    path: `/projects/${slug}`,
    type: "redirect",
    status: 308,
    target: "/projects/backend-golden-paths",
  })),
  { name: "about", path: "/about", type: "ok" },
  { name: "contact", path: "/contact", type: "ok" },
  { name: "admin", path: "/admin", type: "admin" },
  { name: "admin login", path: "/admin/login", type: "ok" },
  { name: "api health", path: "/api/health", type: "json-ok" },
  {
    name: "technical work redirect",
    path: "/technical-work",
    type: "redirect",
    target: "/projects",
  },
  {
    name: "product redirect",
    path: "/product",
    type: "redirect",
    target: "/",
  },
  {
    name: "sitemap",
    path: "/sitemap.xml",
    type: "ok",
    validate(xml) {
      const paths = Array.from(
        xml.matchAll(/<loc>([^<]+)<\/loc>/g),
        (match) => new URL(match[1]).pathname
      );
      deepStrictEqual(
        paths.filter((path) => path.startsWith("/projects/")).sort(),
        projects.map(({ slug }) => `/projects/${slug}`).sort()
      );
    },
  },
  { name: "robots", path: "/robots.txt", type: "ok" },
  { name: "manifest", path: "/manifest.webmanifest", type: "ok" },
  { name: "og image", path: "/og-image.png", type: "ok" },
  { name: "apple icon", path: "/apple-icon.png", type: "ok" },
];

function requestUrl(path) {
  return new URL(path, baseUrl).toString();
}

function normalizeLocation(location) {
  if (!location) {
    return null;
  }

  try {
    return new URL(location, baseUrl).pathname;
  } catch {
    return location;
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function linksIn(html) {
  return Array.from(
    html.matchAll(/<a\b[^>]*\shref=["']([^"']+)["']/gi),
    (match) => match[1]
  );
}

function checkProjectLinks(links, entries) {
  deepStrictEqual(
    links.filter((href) => href.startsWith("/projects/")),
    entries.map(({ slug }) => `/projects/${slug}`)
  );
}

function checkHome(html) {
  const links = linksIn(html);
  const hero = html.match(
    /<section\b[^>]*id="whoami"[\s\S]*?<\/section>/i
  )?.[0];
  const slides = hero?.match(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi) ?? [];
  const technologies = ["Python", "Java", "CI/CD", "AWS"];
  assert(
    slides.length === technologies.length,
    "Expected all four carousel slides."
  );
  for (const [i, name] of technologies.entries()) {
    assert(
      slides[i].includes(`>${name}</span>`) &&
        slides[i].includes(`data-active="${i === 0}"`),
      `Expected ${name} in carousel position ${i + 1} with only the first slide visible.`
    );
  }
  const ids = Array.from(
    html.matchAll(/<section\b[^>]*\sid=["']([^"']+)["']/gi),
    (match) => match[1]
  );
  for (const id of [
    "whoami",
    "experience",
    "selected-systems",
    "about",
    "contact",
  ]) {
    assert(
      ids.filter((value) => value === id).length === 1,
      `Expected one section #${id}.`
    );
    assert(
      links.includes(`#${id}`) || links.includes(`/#${id}`),
      `Missing link to #${id}.`
    );
  }
  checkProjectLinks(
    links,
    projects.filter((project) => project.featured)
  );
  assert(links.includes("/contact"), "Missing link to /contact.");
  assert(
    links.some((href) => /^mailto:[^\s?@]+@[^\s?@]+\.[^\s?@]+/i.test(href)),
    "Missing email link."
  );
  const experience = html.match(
    /<section\b[^>]*\sid=["']experience["'][^>]*>([\s\S]*?)<\/section>/i
  )?.[1];
  const details = experience?.match(/<details\b[^>]*>[\s\S]*?<\/details>/gi);
  assert(details?.length, "Missing expandable experience details.");
  for (const item of details) {
    const body = item.match(
      /<summary\b[\s\S]*?<\/summary>([\s\S]*)<\/details>/i
    )?.[1];
    assert(
      body?.replace(/<[^>]*>/g, "").trim(),
      "Expected summary and experience content."
    );
  }
}

async function runCheck(check) {
  const response = await fetch(requestUrl(check.path), {
    redirect: "manual",
  });

  if (check.type === "webp") {
    assert(
      response.ok &&
        response.headers.get("content-type")?.startsWith("image/webp"),
      "Expected WebP artwork."
    );
    return response.status;
  }

  if (check.type === "ok") {
    assert(
      response.status >= 200 && response.status < 300,
      `Expected 2xx, received ${response.status}.`
    );
    if (check.validate) {
      // Ignore serialized Next.js data so checks only see rendered markup.
      const html = (await response.text()).replace(
        /<script\b[^>]*>[\s\S]*?<\/script>/gi,
        ""
      );
      check.validate(html);
    }
    return response.status;
  }

  if (check.type === "admin") {
    assert(
      (response.status >= 200 && response.status < 300) ||
        redirectStatuses.has(response.status),
      `Expected admin route to render or redirect, received ${response.status}.`
    );
    return response.status;
  }

  if (check.type === "json-ok") {
    assert(
      response.status >= 200 && response.status < 300,
      `Expected 2xx, received ${response.status}.`
    );

    const contentType = response.headers.get("content-type") ?? "";
    assert(
      contentType.includes("application/json"),
      `Expected application/json, received ${contentType || "no content-type"}.`
    );

    const body = await response.json();
    assert(
      body && body.status === "ok",
      `Expected health payload {"status":"ok"}, received ${JSON.stringify(body)}.`
    );
    return response.status;
  }

  if (check.type === "redirect") {
    if (check.status) {
      assert(
        response.status === check.status,
        `Expected ${check.status}, received ${response.status}.`
      );
    }
    assert(
      redirectStatuses.has(response.status),
      `Expected redirect status, received ${response.status}.`
    );

    let location = normalizeLocation(response.headers.get("location"));

    if (!location) {
      const body = await response.text();
      const digestMatch = body.match(/NEXT_REDIRECT;replace;([^;]+);(\d+);/);
      if (digestMatch) {
        location = normalizeLocation(digestMatch[1]);
      }
    }

    assert(
      location === check.target,
      `Expected Location ${check.target}, received ${location ?? "missing"}.`
    );
    return `${response.status} -> ${location}`;
  }

  throw new Error(`Unknown check type: ${check.type}`);
}

const failures = [];

for (const check of checks) {
  try {
    const result = await runCheck(check);
    console.log(`PASS ${check.path} (${check.name}) ${result}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    failures.push(`${check.path} (${check.name}): ${message}`);
    console.error(`FAIL ${check.path} (${check.name}) ${message}`);
  }
}

if (failures.length > 0) {
  console.error("\nRoute smoke validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(`\nRoute smoke validation passed against ${baseUrl.origin}.`);
