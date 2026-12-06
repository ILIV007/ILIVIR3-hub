import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createServer } from "vite";

let routeMetadata;
let vite;

before(async () => {
  vite = await createServer({
    appType: "custom",
    configFile: false,
    logLevel: "silent",
    server: { middlewareMode: true },
  });
  routeMetadata = await vite.ssrLoadModule("/src/utils/routeMetadata.ts");
});

after(async () => {
  await vite?.close();
});

test("decodes a valid project slug once", () => {
  assert.equal(routeMetadata.decodeProjectSlug("ivai-bot"), "ivai-bot");
  assert.equal(routeMetadata.decodeProjectSlug("%25E0"), "%E0");
});

test("returns undefined for malformed encoded project slugs", () => {
  assert.equal(routeMetadata.decodeProjectSlug("%E0"), undefined);
});

test("normalizes root and trailing-slash route paths", () => {
  assert.equal(routeMetadata.normalizeRoutePath("/"), "/");
  assert.equal(routeMetadata.normalizeRoutePath("/projects/"), "/projects");
  assert.equal(routeMetadata.normalizeRoutePath("/projects"), "/projects");
});
