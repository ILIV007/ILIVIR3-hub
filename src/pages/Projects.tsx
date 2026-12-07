import { useMemo, useState } from "react";
import { ProjectCard } from "@components/projects/ProjectCard";
import { getProjectsByCategory, projectFilterCategories, type ProjectFilterCategory } from "@data/projects";
import { useLang } from "@context/useLang";

export function Projects() {
  const { lang } = useLang();
  const [category, setCategory] = useState<ProjectFilterCategory>("All");
  const filtered = useMemo(() => getProjectsByCategory(category), [category]);

  return (
    <main className="page-shell projects-page">
      <header className="page-intro">
        <h1 className="display-heading">{lang === "fa" ? "پروژه‌ها" : "Projects"}</h1>
        <p>
          {lang === "fa"
            ? "این فهرست شامل ۱۸ پروژه با مخزن عمومی و پنج نمونهٔ سایت Sity است. Eggino فقط با نام و تا زمان راستی‌آزمایی منبع عمومی نمایش داده می‌شود."
            : "This catalogue includes 18 projects linked to public repositories and five Sity site entries. Eggino remains listed by name only while a public source awaits verification."}
        </p>
      </header>

      <section className="project-archive" aria-labelledby="archive-title">
        <h2 id="archive-title" className="sr-only">
          {lang === "fa" ? "فهرست پروژه‌ها" : "Project archive"}
        </h2>
        <div
          className="project-filters"
          role="group"
          aria-label={lang === "fa" ? "فیلتر بر اساس دسته" : "Filter by category"}
        >
          {projectFilterCategories.map((item) => {
            const selected = category === item.value;
            return (
              <button
                key={item.value}
                type="button"
                className={`filter-button${selected ? " is-selected" : ""}`}
                aria-pressed={selected}
                aria-controls="project-results"
                onClick={() => setCategory(item.value)}
              >
                {lang === "fa" ? item.fa : item.en}
              </button>
            );
          })}
          <p className="project-count" role="status" aria-live="polite">
            {lang === "fa"
              ? `${filtered.length} پروژه`
              : `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`}
          </p>
        </div>

        <div id="project-results" aria-live="polite">
          {filtered.length > 0 ? (
            <div className="project-grid">
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p className="empty-state">
              {lang === "fa"
                ? "در این دسته هنوز پروژه‌ای نیست."
                : "No projects are listed in this category yet."}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
