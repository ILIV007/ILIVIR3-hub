export type ProjectCategory = "AI tools" | "Browser extensions" | "Agent resources" | "Pending verification";
export type ProjectSourceStatus = "verified" | "pending";
export type ProjectMediaFit = "cover" | "contain";
export type ProjectOwnership = "solo" | "shared";

export interface ProjectContributor {
  name: string;
  role?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  titleFa: string;
  category: ProjectCategory;
  categoryFa: string;
  sourceStatus: ProjectSourceStatus;
  description: string;
  descriptionFa: string;
  shortDesc: string;
  shortDescFa: string;
  repository?: string;
  site?: string;
  telegramBot?: string;
  tags: string[];
  tagsFa: string[];
  ownership?: ProjectOwnership;
  contributors?: ProjectContributor[];
  image?: string;
  imageAlt?: string;
  imageAltFa?: string;
  imageFit?: ProjectMediaFit;
  mediaNote?: string;
  mediaNoteFa?: string;
}

const conceptualMediaNote = "Conceptual illustration — not a product screenshot.";
const conceptualMediaNoteFa = "تصویرسازی مفهومی — نه اسکرین‌شات محصول.";

export const projects: Project[] = [
  {
    id: "ivai-bot",
    slug: "ivai-bot",
    title: "IVAI Bot",
    titleFa: "IVAI Bot",
    category: "AI tools",
    categoryFa: "ابزارهای هوش مصنوعی",
    sourceStatus: "verified",
    description:
      "A Telegram AI assistant with a public repository and bot page. The repository documents the project's intended workflows.",
    descriptionFa:
      "دستیار هوش مصنوعی تلگرام با مخزن عمومی و صفحهٔ ربات؛ مخزن، جریان‌های کاری موردنظر پروژه را مستند می‌کند.",
    shortDesc: "A Telegram AI assistant with a public repository and bot page.",
    shortDescFa: "دستیار هوش مصنوعی تلگرام با مخزن عمومی و صفحهٔ ربات.",
    repository: "https://github.com/ILIV007/IVAI-bot",
    telegramBot: "https://t.me/IVAI_Llm_bot",
    tags: ["Telegram", "AI assistant"],
    tagsFa: ["تلگرام", "دستیار هوش مصنوعی"],
    image: "/images/portfolio/ivai-bot.jpg",
    imageAlt: "Public IVAI Bot profile image shown on its Telegram page.",
    imageAltFa: "تصویر نمایهٔ عمومی IVAI که در صفحهٔ تلگرام این ربات نمایش داده می‌شود.",
    imageFit: "contain",
    mediaNote: "Profile image from the public Telegram bot page.",
    mediaNoteFa: "تصویر نمایه از صفحهٔ عمومی ربات تلگرام.",
  },
  {
    id: "void-ads",
    slug: "void-ads",
    title: "Void Ads",
    titleFa: "Void Ads",
    category: "Browser extensions",
    categoryFa: "افزونه‌های مرورگر",
    sourceStatus: "verified",
    description:
      "A browser-extension project whose public README describes ad blocking, consent-prompt rejection, and separate browsing identities.",
    descriptionFa:
      "پروژهٔ افزونهٔ مرورگری که README عمومی آن مسدودسازی تبلیغات، رد درخواست‌های رضایت و هویت‌های مرور جداگانه را شرح می‌دهد.",
    shortDesc: "The public README documents ad blocking, consent prompts, and browsing identities.",
    shortDescFa: "README عمومی مسدودسازی تبلیغات، درخواست‌های رضایت و هویت‌های مرور را مستند می‌کند.",
    repository: "https://github.com/ILIV007/Void-ads",
    site: "https://iliv007.github.io/Void-ads/",
    tags: ["Browser extension", "Ad blocking", "Consent tools"],
    tagsFa: ["افزونهٔ مرورگر", "مسدودسازی تبلیغات", "ابزارهای رضایت"],
    image: "/images/portfolio/void-ads-popup.png",
    imageAlt:
      "Void Ads extension popup from its public repository, showing a blocked-request count, pause controls, stopped domains, and an identity selector.",
    imageAltFa:
      "پنجرهٔ افزونهٔ Void Ads از مخزن عمومی آن؛ با شمار درخواست‌های مسدودشده، کنترل‌های مکث، دامنه‌های متوقف‌شده و انتخاب‌گر هویت.",
    imageFit: "contain",
    mediaNote: "Authentic extension screenshot from the public repository.",
    mediaNoteFa: "اسکرین‌شات واقعی افزونه از مخزن عمومی پروژه.",
  },
  {
    id: "prime-agent",
    slug: "prime-agent",
    title: "Prime Agent",
    titleFa: "Prime Agent",
    category: "Agent resources",
    categoryFa: "منابع ایجنت",
    sourceStatus: "verified",
    description:
      "A curated collection of agent skills, browsable on a public site and accompanied by a machine-readable skills.json manifest.",
    descriptionFa:
      "مجموعه‌ای گزینش‌شده از مهارت‌های ایجنت که در وب‌سایتی عمومی قابل مرور است و مانیفست machine-readable با نام skills.json دارد.",
    shortDesc: "A browsable agent-skill collection with a machine-readable manifest.",
    shortDescFa: "مجموعه‌ای قابل مرور از مهارت‌های ایجنت با مانیفستی ماشین‌خوان.",
    repository: "https://github.com/ILIV007/Prime-agent",
    site: "https://iliv007.github.io/Prime-agent/",
    tags: ["Agent skills", "skills.json"],
    tagsFa: ["مهارت‌های ایجنت", "skills.json"],
    image: "/images/portfolio/prime-agent.webp",
    imageAlt: "An abstract conceptual illustration of connected floating panels in navy, teal, and violet.",
    imageAltFa: "تصویرسازی مفهومی انتزاعی از صفحه‌های شناور سرمه‌ای، فیروزه‌ای و بنفش که به هم پیوند خورده‌اند.",
    imageFit: "cover",
    mediaNote: conceptualMediaNote,
    mediaNoteFa: conceptualMediaNoteFa,
  },
  {
    id: "eggino",
    slug: "eggino",
    title: "Eggino",
    titleFa: "Eggino",
    category: "Pending verification",
    categoryFa: "در انتظار بررسی",
    sourceStatus: "pending",
    description:
      "No public project source or details have been verified yet. This entry remains pending until a verifiable reference is available.",
    descriptionFa:
      "هنوز منبع عمومی یا جزئیات پروژه‌ای تأیید نشده است. این مورد تا زمان ارائهٔ مرجعی قابل‌راستی‌آزمایی در وضعیت انتظار می‌ماند.",
    shortDesc: "Details pending verification.",
    shortDescFa: "جزئیات در انتظار بررسی است.",
    tags: [],
    tagsFa: [],
  },
];

export const getProjectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
export const getFeatured = () => projects;
export const getByCategory = (category: ProjectCategory) =>
  projects.filter((project) => project.category === category);
