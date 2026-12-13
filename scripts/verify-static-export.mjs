import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const environments = new Map([
  [
    "production",
    {
      site: "https://telkie.com",
      metaRobots: "index, follow",
      robotsText: ["User-Agent: *", "Allow: /", "Sitemap: https://telkie.com/sitemap.xml"],
    },
  ],
  [
    "uat",
    {
      site: "https://uat.telkie.com",
      metaRobots: "noindex, nofollow",
      robotsText: ["User-Agent: *", "Disallow: /"],
    },
  ],
]);

const environment = process.argv[2];
const expected = environments.get(environment);
assert.ok(expected, "Usage: node scripts/verify-static-export.mjs <production|uat>");

const [html, notFound, robots, sitemap] = await Promise.all(
  ["index.html", "404.html", "robots.txt", "sitemap.xml"].map((file) =>
    readFile(new URL(`../out/${file}`, import.meta.url), "utf8"),
  ),
);

const metaRobots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
const sitemapLocations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => new URL(url).href,
);

assert.equal(metaRobots, expected.metaRobots, `${environment} robots meta tag`);
assert.ok(canonical, `${environment} canonical URL is missing`);
assert.equal(new URL(canonical).href, new URL(expected.site).href, `${environment} canonical URL`);
assert.deepEqual(robots.split(/\r?\n/).filter(Boolean), expected.robotsText, `${environment} robots.txt`);
assert.ok(sitemapLocations.includes(new URL(expected.site).href), `${environment} homepage missing from sitemap`);
assert.ok(sitemapLocations.every((url) => new URL(url).origin === expected.site), `${environment} sitemap contains another origin`);
assert.match(notFound, /<a\b[^>]*\bhref="\/"[^>]*>Return to homepage<\/a>/, `${environment} custom 404 is missing`);

console.log(`${environment} static export search settings and 404 page verified.`);
