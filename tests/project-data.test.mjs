import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createServer } from "vite";

let projects;
let vite;

before(async () => {
  vite = await createServer({
    appType: "custom",
    configFile: false,
    logLevel: "silent",
    server: { middlewareMode: true },
  });
  const projectModule = await vite.ssrLoadModule("/src/data/projects.ts");
  projects = projectModule.projects;
});

after(async () => {
  await vite?.close();
});

test("verified projects lead and Eggino remains pending", () => {
  assert.deepEqual(projects.map((project) => project.slug), ["ivai-bot", "void-ads", "prime-agent", "eggino"]);
  assert.deepEqual(projects.map((project) => project.sourceStatus), ["verified", "verified", "verified", "pending"]);
});

test("verified project tags have a Persian label for every English tag", () => {
  for (const project of projects.filter((item) => item.sourceStatus === "verified")) {
    assert.equal(project.tagsFa.length, project.tags.length, `${project.slug} tag translations`);
  }
});

test("current projects omit optional ownership and contributor details until confirmed", () => {
  for (const project of projects) {
    assert.equal(Object.hasOwn(project, "ownership"), false, `${project.slug} ownership`);
    assert.equal(Object.hasOwn(project, "contributors"), false, `${project.slug} contributors`);
  }
});
