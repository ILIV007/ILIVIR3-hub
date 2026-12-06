import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ProjectCard } from "@components/projects/ProjectCard";
import { useLang } from "@context/useLang";
import { projects } from "@data/projects";

export function FeaturedProjects() {
  const { lang } = useLang();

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
                ? "سه پروژهٔ تأییدشده در آغاز فهرست‌اند؛ Eggino همچنان در انتظار تأیید است."
                : "Three verified projects lead; Eggino remains pending verification."}
            </p>
          </div>
          <Link className="text-link" to="/projects">
            {lang === "fa" ? "همهٔ پروژه‌ها" : "All projects"}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}
