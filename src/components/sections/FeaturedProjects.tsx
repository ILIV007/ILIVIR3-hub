import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ProjectCard } from "@components/projects/ProjectCard";
import { useLang } from "@context/useLang";
import { getFeatured } from "@data/projects";

export function FeaturedProjects() {
  const { lang } = useLang();
  const featuredProjects = getFeatured();

  return (
    <section className="selected-work" id="projects" aria-labelledby="selected-work-title">
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <h2 id="selected-work-title" className="display-heading">
              {lang === "fa" ? "پروژه‌های منتخب" : "Selected work"}
            </h2>
            <p>
              {lang === "fa"
                ? "گزیده‌ای از ۱۸ پروژه با مخزن عمومی بررسی‌شده؛ Eggino همچنان در انتظار راستی‌آزمایی منبع است."
                : "A selection from 18 projects with checked public repositories; Eggino remains pending source verification."}
            </p>
          </div>
          <Link className="text-link" to="/projects">
            {lang === "fa" ? "همهٔ پروژه‌ها" : "All projects"}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
