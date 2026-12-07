import type { Lang } from "@context/useLang";
import type { Project } from "@data/projects";

const PENDING_DESCRIPTION_FA =
  "این مورد فقط با نام نمایش داده می‌شود و منبع عمومی آن هنوز در انتظار راستی‌آزمایی است.";

export function getProjectRouteMetadata(project: Project, lang: Lang) {
  const description =
    lang === "fa"
      ? (project.descriptionFa ??
        project.description ??
        project.shortDescFa ??
        project.shortDesc ??
        (project.sourceStatus === "pending" ? PENDING_DESCRIPTION_FA : undefined))
      : (project.description ??
        project.shortDesc ??
        (project.sourceStatus === "pending"
          ? "Eggino is listed by name only while a public source awaits verification."
          : undefined));

  return {
    title: (lang === "fa" ? project.titleFa : project.title) ?? project.title,
    description: description ?? `${project.title} project details.`,
  };
}
