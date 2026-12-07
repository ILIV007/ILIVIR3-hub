import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { existsSync, statSync } from "node:fs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";

let projects;
let getFeatured;
let getProjectsByCategory;
let projectCategoryLabels;
let ProjectCard;
let LangContext;
let getProjectRouteMetadata;
let vite;

const approvedRepositories = new Set([
  "arkeen-serpent",
  "Cv-website",
  "Donate",
  "ILIV007",
  "ILIVIR3-hub",
  "IVAI-App",
  "IVAI-bot",
  "Lyra",
  "MeridianFeed",
  "pixellores",
  "Prime-agent",
  "Proxiv3",
  "Smart-Alarm-IoT",
  "Store-Management-SQL",
  "TradeAgentIV",
  "Void-ads",
  "win-opt",
  "Zoom-SALK",
]);

before(async () => {
  vite = await createServer({
    appType: "custom",
    logLevel: "silent",
    ssr: { resolve: { externalConditions: ["node", "module-sync"] } },
    server: { middlewareMode: true },
  });
  const projectModule = await vite.ssrLoadModule("/src/data/projects.ts");
  const cardModule = await vite.ssrLoadModule("/src/components/projects/ProjectCard.tsx");
  const langModule = await vite.ssrLoadModule("/src/context/useLang.ts");
  const projectSeoModule = await vite.ssrLoadModule("/src/utils/projectSeo.ts");
  projects = projectModule.projects;
  getFeatured = projectModule.getFeatured;
  getProjectsByCategory = projectModule.getProjectsByCategory;
  projectCategoryLabels = projectModule.projectCategoryLabels;
  ProjectCard = cardModule.ProjectCard;
  LangContext = langModule.LangContext;
  getProjectRouteMetadata = projectSeoModule.getProjectRouteMetadata;
});

after(async () => {
  await vite?.close();
});

function renderCard(project, lang = "en") {
  const language = {
    lang,
    dir: lang === "fa" ? "rtl" : "ltr",
    setLang: () => {},
    toggleLang: () => {},
    t: (en) => en,
  };
  const markup = React.createElement(
    LangContext.Provider,
    { value: language },
    React.createElement(
      MemoryRouter,
      { initialEntries: ["/"] },
      React.createElement(ProjectCard, { project }),
    ),
  );
  return renderToStaticMarkup(markup);
}

function escapeRenderedText(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#x27;");
}

test("catalogue keeps the 18 approved verified repositories and pending Eggino alongside site-only showcases", () => {
  const verified = projects.filter((project) => project.sourceStatus === "verified");
  const repositories = verified.filter((project) => project.repository);
  const pending = projects.filter((project) => project.sourceStatus === "pending");
  assert.equal(verified.length, 23);
  assert.equal(repositories.length, 18);
  assert.equal(pending.length, 1);
  assert.deepEqual(
    new Set(repositories.map((project) => new URL(project.repository).pathname.split("/").at(-1))),
    approvedRepositories,
  );
  assert.deepEqual(
    pending.map((project) => project.slug),
    ["eggino"],
  );
});

test("slugs, ids, and repository URLs are unique and every verified entry has a public destination", () => {
  for (const field of ["id", "slug", "repository"]) {
    const values = projects.map((project) => project[field]).filter(Boolean);
    assert.equal(new Set(values).size, values.length, `${field} values must be unique`);
  }
  for (const project of projects.filter((item) => item.sourceStatus === "verified")) {
    assert.ok(project.repository || project.site, `${project.slug} needs a verified public destination`);
    if (project.repository) {
      assert.match(project.repository, /^https:\/\/github\.com\/ILIV007\/[A-Za-z0-9._-]+$/);
    }
    assert.ok(project.description && project.shortDesc, `${project.slug} needs evidence-backed descriptions`);
  }
});

test("Eggino remains name-only, pending, and without unverified links or media", () => {
  const eggino = projects.find((project) => project.slug === "eggino");
  assert.ok(eggino);
  assert.equal(eggino.title, "Eggino");
  assert.equal(eggino.sourceStatus, "pending");
  assert.equal(eggino.category, "Pending verification");
  for (const field of [
    "description",
    "descriptionFa",
    "shortDesc",
    "shortDescFa",
    "repository",
    "site",
    "telegramBot",
    "telegramChannel",
    "image",
    "imageAlt",
    "mediaNote",
  ]) {
    assert.equal(eggino[field], undefined, `Eggino must not have ${field}`);
  }
  assert.equal(eggino.tags, undefined);
  assert.equal(eggino.tagsFa, undefined);
});

test("Eggino route SEO metadata uses a pending description in English and Persian", () => {
  const eggino = projects.find((project) => project.slug === "eggino");
  assert.ok(eggino);
  assert.deepEqual(getProjectRouteMetadata(eggino, "en"), {
    title: "Eggino",
    description: "Eggino is listed by name only while a public source awaits verification.",
  });
  assert.deepEqual(getProjectRouteMetadata(eggino, "fa"), {
    title: "Eggino",
    description: "این مورد فقط با نام نمایش داده می‌شود و منبع عمومی آن هنوز در انتظار راستی‌آزمایی است.",
  });
});

test("Home highlights are explicit and limited to three verified projects", () => {
  assert.deepEqual(
    getFeatured().map((project) => project.slug),
    ["ivai-bot", "void-ads", "prime-agent"],
  );
  assert.ok(getFeatured().every((project) => project.sourceStatus === "verified"));
});

test("category labels are bilingual and category filtering includes pending only when selected", () => {
  for (const [category, labels] of Object.entries(projectCategoryLabels)) {
    assert.ok(labels.en && labels.fa, `${category} needs English and Persian labels`);
    assert.ok(getProjectsByCategory(category).every((project) => project.category === category));
  }
  assert.equal(getProjectsByCategory("All").length, 24);
  assert.equal(
    getProjectsByCategory("Pending verification")
      .map((project) => project.slug)
      .join(","),
    "eggino",
  );
  assert.equal(getProjectsByCategory("AI & assistants").length, 3);
});

test("web portfolios, donation page, profile, hub, and Sity sites use the websites and portals category", () => {
  const expectedSlugs = [
    "cv-website",
    "donate",
    "iliv007-profile",
    "ilivir3-hub",
    "sity-launch",
    "sity-atlas",
    "sity-flow",
  ];
  assert.deepEqual(
    getProjectsByCategory("Websites & portals").map((project) => project.slug),
    expectedSlugs,
  );
  assert.deepEqual(
    expectedSlugs.map((slug) => projects.find((project) => project.slug === slug).category),
    expectedSlugs.map(() => "Websites & portals"),
  );
});

test("five Sity entries use exact site-only links and authentic local screenshots", () => {
  const expected = [
    {
      slug: "sity-launch",
      site: "https://sity-launch.pages.dev/",
      image: "/images/portfolio/sity-launch.webp",
    },
    { slug: "sity-pulse", site: "https://sity-pulse.pages.dev/", image: "/images/portfolio/sity-pulse.webp" },
    { slug: "sity-atlas", site: "https://sity-atlas.pages.dev/", image: "/images/portfolio/sity-atlas.webp" },
    { slug: "sity-learn", site: "https://sity-learn.pages.dev/", image: "/images/portfolio/sity-learn.webp" },
    { slug: "sity-flow", site: "https://sity-flow.pages.dev/", image: "/images/portfolio/sity-flow.webp" },
  ];
  const sityProjects = projects.filter((project) => project.slug.startsWith("sity-"));
  assert.deepEqual(
    sityProjects.map(({ slug, site, image }) => ({ slug, site, image })),
    expected,
  );

  for (const project of sityProjects) {
    assert.equal(project.sourceStatus, "verified");
    assert.equal(project.repository, undefined, `${project.slug} must remain site-only`);
    assert.ok(project.description && project.descriptionFa && project.shortDesc && project.shortDescFa);
    assert.ok(project.imageAlt && project.imageAltFa && project.mediaNote && project.mediaNoteFa);
    const asset = new URL(`../public/${project.image.slice(1)}`, import.meta.url);
    assert.ok(existsSync(asset), `${project.slug} screenshot asset must exist`);
    assert.ok(statSync(asset).size > 10_000, `${project.slug} screenshot asset must not be empty`);

    const markupEn = renderCard(project, "en");
    const markupFa = renderCard(project, "fa");
    assert.ok(markupEn.includes(`href="${project.site}"`), `${project.slug} English card link`);
    assert.ok(markupFa.includes(`href="${project.site}"`), `${project.slug} Persian card link`);
    assert.ok(markupEn.includes(`src="${project.image}"`), `${project.slug} image path`);
    assert.ok(markupEn.includes(escapeRenderedText(project.imageAlt)), `${project.slug} English alt text`);
    assert.ok(markupFa.includes(escapeRenderedText(project.imageAltFa)), `${project.slug} Persian alt text`);
    assert.ok(markupEn.includes(escapeRenderedText(project.mediaNote)), `${project.slug} English media note`);
    assert.ok(
      markupFa.includes(escapeRenderedText(project.mediaNoteFa)),
      `${project.slug} Persian media note`,
    );
  }
});

test("verified project tags have a Persian label for every English tag", () => {
  for (const project of projects.filter((item) => item.sourceStatus === "verified")) {
    assert.equal(project.tagsFa?.length ?? 0, project.tags?.length ?? 0, `${project.slug} tag translations`);
  }
});

test("optional card fields render safely for both pending and sparse verified records", () => {
  const eggino = projects.find((project) => project.slug === "eggino");
  const pendingMarkup = renderCard(eggino);
  const pendingMarkupFa = renderCard(eggino, "fa");
  assert.match(pendingMarkup, /Eggino/);
  assert.match(pendingMarkup, /Details pending verification/);
  assert.match(pendingMarkupFa, /جزئیات در انتظار بررسی/);
  assert.doesNotMatch(pendingMarkup, /undefined/);
  assert.doesNotMatch(pendingMarkup, /https:\/\//);

  const sparseProject = {
    id: "sparse-project",
    slug: "sparse-project",
    title: "Sparse Project",
    titleFa: "Sparse Project",
    category: "Apps & games",
    categoryFa: "اپ‌ها و بازی‌ها",
    sourceStatus: "verified",
    repository: "https://github.com/ILIV007/sparse-project",
  };
  const sparseMarkup = renderCard(sparseProject);
  const sparseMarkupFa = renderCard(sparseProject, "fa");
  assert.match(sparseMarkup, /Sparse Project/);
  assert.match(sparseMarkup, /Repository/);
  assert.match(sparseMarkup, /No project artwork is included\./);
  assert.match(sparseMarkupFa, /تصویری برای این پروژه ارائه نشده است\./);
  assert.doesNotMatch(sparseMarkup, /Details pending verification/);
  assert.doesNotMatch(sparseMarkupFa, /جزئیات در انتظار بررسی/);
  assert.doesNotMatch(sparseMarkup, /<img|<ul|undefined/);
});

test("current projects omit optional ownership and contributor details until confirmed", () => {
  for (const project of projects) {
    assert.equal(Object.hasOwn(project, "ownership"), false, `${project.slug} ownership`);
    assert.equal(Object.hasOwn(project, "contributors"), false, `${project.slug} contributors`);
  }
});
