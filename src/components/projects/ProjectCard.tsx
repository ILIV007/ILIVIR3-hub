import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "@context/useLang";
import { TelegramIcon } from "@components/ui/TelegramIcon";
import type { Project } from "@data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const { lang } = useLang();
  const title = lang === "fa" ? project.titleFa : project.title;
  const description =
    lang === "fa" ? (project.shortDescFa ?? project.shortDesc) : (project.shortDesc ?? project.shortDescFa);
  const category = lang === "fa" ? project.categoryFa : project.category;
  const tags = (lang === "fa" ? project.tagsFa : project.tags) ?? project.tags ?? [];
  const emptyMediaLabel =
    project.sourceStatus === "pending"
      ? lang === "fa"
        ? "جزئیات در انتظار بررسی"
        : "Details pending verification"
      : lang === "fa"
        ? "تصویری برای این پروژه ارائه نشده است."
        : "No project artwork is included.";
  const detailLabel =
    project.sourceStatus === "pending"
      ? lang === "fa"
        ? `مشاهدهٔ وضعیت بررسی ${title}`
        : `View ${title} verification status`
      : lang === "fa"
        ? `مشاهدهٔ جزئیات پروژهٔ ${title}`
        : `View ${title} project details`;

  return (
    <article className={`project-card${project.sourceStatus === "pending" ? " project-card--pending" : ""}`}>
      <Link
        to={`/project/${project.slug}`}
        className={`project-card__visual${project.image ? "" : " project-card__visual--pending"}`}
        aria-label={detailLabel}
      >
        {project.image ? (
          <img
            className={project.imageFit === "contain" ? "is-contained" : undefined}
            src={project.image}
            alt={lang === "fa" ? (project.imageAltFa ?? "") : (project.imageAlt ?? "")}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="project-card__pending-media">{emptyMediaLabel}</span>
        )}
      </Link>
      {project.mediaNote && (
        <p className="project-media-note">
          {lang === "fa" ? (project.mediaNoteFa ?? project.mediaNote) : project.mediaNote}
        </p>
      )}

      <div className="project-card__body">
        <p className="project-card__category">{category}</p>
        <h3 className="project-card__title">
          <Link to={`/project/${project.slug}`} className="group-hover:text-accent-cyan transition-colors">
            {title}
          </Link>
        </h3>
        {description && <p className="project-card__description">{description}</p>}
        {tags.length > 0 && (
          <ul
            className="project-card__tags"
            aria-label={lang === "fa" ? "موضوعات و فناوری‌ها" : "Topics and technologies"}
          >
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        {(project.repository || project.site || project.telegramBot || project.telegramChannel) && (
          <div className="project-card__links">
            {project.repository && (
              <a href={project.repository} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" />
                <span>{lang === "fa" ? "مخزن" : "Repository"}</span>
                <span className="sr-only"> — {title}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            {project.site && (
              <a href={project.site} target="_blank" rel="noopener noreferrer">
                <ExternalLink aria-hidden="true" />
                <span>{lang === "fa" ? "وب‌سایت پروژه" : "Project site"}</span>
                <span className="sr-only"> — {title}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            {project.telegramBot && (
              <a href={project.telegramBot} target="_blank" rel="noopener noreferrer">
                <TelegramIcon />
                <span>{lang === "fa" ? "ربات تلگرام" : "Telegram bot"}</span>
                <span className="sr-only"> — {title}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            {project.telegramChannel && (
              <a href={project.telegramChannel} target="_blank" rel="noopener noreferrer">
                <TelegramIcon />
                <span>{lang === "fa" ? "کانال تلگرام" : "Telegram channel"}</span>
                <span className="sr-only"> — {title}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
