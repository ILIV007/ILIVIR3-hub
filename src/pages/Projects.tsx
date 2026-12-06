import { useMemo, useState } from "react";
import { ProjectCard } from "@components/projects/ProjectCard";
import { projects, type ProjectCategory } from "@data/projects";
import { useLang } from "@context/useLang";

type FilterCategory = "All" | ProjectCategory;

const categories: Array<{ value: FilterCategory; en: string; fa: string }> = [
  { value: "All", en: "All", fa: "همه" },
  { value: "AI tools", en: "AI tools", fa: "ابزارهای هوش مصنوعی" },
  { value: "Browser extensions", en: "Browser extensions", fa: "افزونه‌های مرورگر" },
  { value: "Agent resources", en: "Agent resources", fa: "منابع ایجنت" },
  { value: "Pending verification", en: "Pending verification", fa: "در انتظار بررسی" },
];

export function Projects() {
  const { lang } = useLang();
  const [category, setCategory] = useState<FilterCategory>("All");
  const filtered = useMemo(
    () => category === "All" ? projects : projects.filter((project) => project.category === category),
    [category],
  );

  return (
    <main className="page-shell projects-page">
      <header className="page-intro">
        <h1 className="display-heading">{lang === "fa" ? "پروژه‌ها" : "Projects"}</h1>
        <p>
          {lang === "fa"
            ? "سه مورد به منبع عمومی پیوند دارند؛ جزئیات Eggino تا زمان تأیید یک مرجع قابل‌راستی‌آزمایی در انتظار بررسی است."
            : "Three entries link to public sources. Eggino remains listed while its details await a verifiable reference."}
        </p>
      </header>

      <section className="project-archive" aria-labelledby="archive-title">
        <h2 id="archive-title" className="sr-only">{lang === "fa" ? "فهرست پروژه‌ها" : "Project archive"}</h2>
        <div className="project-filters" role="group" aria-label={lang === "fa" ? "فیلتر بر اساس دسته" : "Filter by category"}>
          {categories.map((item) => {
            const selected = category === item.value;
            return (
              <button
                key={item.value}
                type="button"
                className={`filter-button${selected ? " is-selected" : ""}`}
                aria-pressed={selected}
                onClick={() => setCategory(item.value)}
              >
                {lang === "fa" ? item.fa : item.en}
              </button>
            );
          })}
          <p className="project-count" role="status" aria-live="polite">
            {lang === "fa" ? `${filtered.length} پروژه` : `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="project-grid">
            {filtered.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        ) : (
          <p className="empty-state">
            {lang === "fa" ? "در این دسته هنوز پروژه‌ای نیست." : "No projects are listed in this category yet."}
          </p>
        )}
      </section>
    </main>
  );
}
