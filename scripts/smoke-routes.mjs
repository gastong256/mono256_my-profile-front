const DEFAULT_BASE_URL = "http://localhost:3000";
const baseUrl = new URL(process.env.BASE_URL ?? DEFAULT_BASE_URL);

const redirectStatuses = new Set([301, 302, 303, 307, 308]);

const checks = [
  { name: "home", path: "/", type: "ok" },
  { name: "experience", path: "/experience", type: "ok" },
  { name: "technical work", path: "/technical-work", type: "ok" },
  { name: "about", path: "/about", type: "ok" },
  { name: "contact", path: "/contact", type: "ok" },
  { name: "admin", path: "/admin", type: "admin" },
  { name: "admin login", path: "/admin/login", type: "ok" },
  { name: "api health", path: "/api/health", type: "json-ok" },
  {
    name: "projects redirect",
    path: "/projects",
    type: "redirect",
    target: "/technical-work",
  },
  {
    name: "project detail redirect",
    path: "/projects/example-slug",
    type: "redirect",
    target: "/technical-work",
  },
  {
    name: "product redirect",
    path: "/product",
    type: "redirect",
    target: "/",
  },
  { name: "create redirect", path: "/create", type: "redirect", target: "/" },
  {
    name: "result redirect",
    path: "/result/example-id",
    type: "redirect",
    target: "/",
  },
  { name: "sitemap", path: "/sitemap.xml", type: "ok" },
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

async function runCheck(check) {
  const response = await fetch(requestUrl(check.path), {
    redirect: "manual",
  });

  if (check.type === "ok") {
    assert(
      response.status >= 200 && response.status < 300,
      `Expected 2xx, received ${response.status}.`
    );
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
