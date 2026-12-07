import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getProjectBySlug, projects } from "@data/projects";
import { useLang } from "@context/useLang";
import { TelegramIcon } from "@components/ui/TelegramIcon";

export function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, dir } = useLang();
  const project = getProjectBySlug(slug ?? "");

  if (!project) return <Navigate to="/404" replace />;

  const title = lang === "fa" ? project.titleFa : project.title;
  const description =
    lang === "fa"
      ? (project.descriptionFa ?? project.description)
      : (project.description ?? project.descriptionFa);
  const category = lang === "fa" ? project.categoryFa : project.category;
  const tags = (lang === "fa" ? project.tagsFa : project.tags) ?? project.tags ?? [];
  const backArrow = dir === "rtl" ? <ArrowRight aria-hidden="true" /> : <ArrowLeft aria-hidden="true" />;
  const related = projects.filter((item) => item.slug !== project.slug);

  return (
    <main className="page-shell project-detail">
      <nav className="breadcrumbs" aria-label={lang === "fa" ? "مسیر صفحه" : "Breadcrumb"}>
        <Link to="/">{lang === "fa" ? "خانه" : "Home"}</Link>
        <span aria-hidden="true">/</span>
        <Link to="/projects">{lang === "fa" ? "پروژه‌ها" : "Projects"}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>

      <div className="project-detail__layout">
        <div className="project-detail__copy">
          <p className="project-detail__category">{category}</p>
          <h1 className="display-heading">{title}</h1>
          {description && <p className="project-detail__description">{description}</p>}
          {project.sourceStatus === "pending" && (
            <p className="project-verification-note" role="status">
              {lang === "fa"
                ? "هنوز منبع عمومی برای این مورد تأیید نشده است؛ جزئیات و پیوندهای بیرونی تا زمان راستی‌آزمایی نمایش داده نمی‌شوند."
                : "No public source has been verified for this entry yet. Details and external links are intentionally omitted until one is available."}
            </p>
          )}
          {tags.length > 0 && (
            <ul
              className="project-detail__tags"
              aria-label={lang === "fa" ? "موضوعات و فناوری‌ها" : "Topics and technologies"}
            >
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}

          {(project.repository || project.site || project.telegramBot || project.telegramChannel) && (
            <div className="project-detail__actions">
              {project.repository && (
                <a
                  className="atelier-button atelier-button--primary"
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github aria-hidden="true" />
                  {lang === "fa" ? "مشاهدهٔ مخزن" : "View repository"}
                  <span className="sr-only"> — {title}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
              {project.site && (
                <a
                  className="atelier-button atelier-button--quiet"
                  href={project.site}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink aria-hidden="true" />
                  {lang === "fa" ? "وب‌سایت پروژه" : "Project site"}
                  <span className="sr-only"> — {title}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
              {project.telegramBot && (
                <a
                  className="atelier-button atelier-button--quiet"
                  href={project.telegramBot}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <TelegramIcon />
                  {lang === "fa" ? "بازکردن ربات تلگرام" : "Open Telegram bot"}
                  <span className="sr-only"> — {title}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
              {project.telegramChannel && (
                <a
                  className="atelier-button atelier-button--quiet"
                  href={project.telegramChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <TelegramIcon />
                  {lang === "fa" ? "مشاهدهٔ کانال تلگرام" : "View Telegram channel"}
                  <span className="sr-only"> — {title}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        <figure className="project-detail__art">
          {project.image ? (
            <img
              className={project.imageFit === "contain" ? "is-contained" : undefined}
              src={project.image}
              alt={lang === "fa" ? (project.imageAltFa ?? "") : (project.imageAlt ?? "")}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          ) : (
            <div className="project-detail__pending-media">
              <p>
                {lang === "fa"
                  ? "رسانه‌ای برای این مورد اضافه نشده است."
                  : "No project media is included for this entry."}
              </p>
            </div>
          )}
          {project.mediaNote ? (
            <figcaption>
              {lang === "fa" ? (project.mediaNoteFa ?? project.mediaNote) : project.mediaNote}
            </figcaption>
          ) : project.sourceStatus === "pending" ? (
            <figcaption>
              {lang === "fa"
                ? "تا زمان تأیید منبع، تصویر یا جزئیات افزوده نمی‌شود."
                : "No image or detail is added until a source is verified."}
            </figcaption>
          ) : null}
        </figure>
      </div>

      <div className="project-detail__bottom">
        <Link to="/projects" className="text-link">
          {backArrow}
          {lang === "fa" ? "بازگشت به همهٔ پروژه‌ها" : "Back to all projects"}
        </Link>
        <div className="related-projects" aria-label={lang === "fa" ? "پروژه‌های دیگر" : "More projects"}>
          <p>{lang === "fa" ? "پروژه‌های دیگر" : "More projects"}</p>
          {related.map((item) => (
            <Link key={item.id} to={`/project/${item.slug}`}>
              {lang === "fa" ? item.titleFa : item.title}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
