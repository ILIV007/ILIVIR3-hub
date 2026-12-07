export type ProjectCategory =
  | "AI & assistants"
  | "Apps & games"
  | "Websites & portals"
  | "Automation & bots"
  | "Browser extensions"
  | "Agent resources"
  | "Systems & data"
  | "Research & vision"
  | "Windows utilities"
  | "Editorial & publishing"
  | "Pending verification";
export type ProjectFilterCategory = "All" | ProjectCategory;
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
  description?: string;
  descriptionFa?: string;
  shortDesc?: string;
  shortDescFa?: string;
  repository?: string;
  site?: string;
  telegramBot?: string;
  telegramChannel?: string;
  tags?: string[];
  tagsFa?: string[];
  ownership?: ProjectOwnership;
  contributors?: ProjectContributor[];
  image?: string;
  imageAlt?: string;
  imageAltFa?: string;
  imageFit?: ProjectMediaFit;
  mediaNote?: string;
  mediaNoteFa?: string;
}

export const projectCategoryLabels: Record<ProjectCategory, { en: string; fa: string }> = {
  "AI & assistants": { en: "AI & assistants", fa: "هوش مصنوعی و دستیارها" },
  "Apps & games": { en: "Apps & games", fa: "اپ‌ها و بازی‌ها" },
  "Websites & portals": { en: "Websites & portals", fa: "وب‌سایت‌ها و درگاه‌ها" },
  "Automation & bots": { en: "Automation & bots", fa: "خودکارسازی و ربات‌ها" },
  "Browser extensions": { en: "Browser extensions", fa: "افزونه‌های مرورگر" },
  "Agent resources": { en: "Agent resources", fa: "منابع ایجنت‌ها" },
  "Systems & data": { en: "Systems & data", fa: "سامانه‌ها و داده" },
  "Research & vision": { en: "Research & vision", fa: "پژوهش و بینایی ماشین" },
  "Windows utilities": { en: "Windows utilities", fa: "ابزارهای ویندوز" },
  "Editorial & publishing": { en: "Editorial & publishing", fa: "ویراستاری و انتشار" },
  "Pending verification": { en: "Pending verification", fa: "در انتظار بررسی" },
};

export const projectFilterCategories: Array<{
  value: ProjectFilterCategory;
  en: string;
  fa: string;
}> = [
  { value: "All", en: "All", fa: "همه" },
  ...Object.entries(projectCategoryLabels).map(([value, labels]) => ({
    value: value as ProjectCategory,
    ...labels,
  })),
];

const conceptualMediaNote = "Conceptual illustration — not a product screenshot.";
const conceptualMediaNoteFa = "تصویرسازی مفهومی — نه اسکرین‌شات محصول.";

// `verified` means a public repository or live site was checked for this catalogue;
// it does not independently certify every source claim or project runtime.
export const projects: Project[] = [
  {
    id: "ivai-bot",
    slug: "ivai-bot",
    title: "IVAI Bot",
    titleFa: "IVAI Bot",
    category: "AI & assistants",
    categoryFa: projectCategoryLabels["AI & assistants"].fa,
    sourceStatus: "verified",
    description:
      "An English-first Telegram AI assistant built for Cloudflare Workers; its public README describes Persian as an optional second language.",
    descriptionFa:
      "دستیار هوش مصنوعی تلگرام با محوریت زبان انگلیسی که برای Cloudflare Workers ساخته شده است؛ README عمومی، فارسی را زبان دوم اختیاری معرفی می‌کند.",
    shortDesc: "An English-first Telegram AI assistant with an optional Persian language mode.",
    shortDescFa: "دستیار هوش مصنوعی تلگرام با محوریت انگلیسی و حالت اختیاری فارسی.",
    repository: "https://github.com/ILIV007/IVAI-bot",
    telegramBot: "https://t.me/IVAI_Llm_bot",
    tags: ["Telegram", "AI assistant", "Cloudflare Workers"],
    tagsFa: ["تلگرام", "دستیار هوش مصنوعی", "Cloudflare Workers"],
    image: "/images/portfolio/ivai-bot-promo.jpg",
    imageAlt: "The IVAI Bot profile artwork on a violet and teal promotional background.",
    imageAltFa: "اثر نمایهٔ IVAI Bot روی پس‌زمینهٔ تبلیغاتی بنفش و سبزآبی.",
    imageFit: "cover",
    mediaNote: "Promotional composition based on the public Telegram profile art; not a product screenshot.",
    mediaNoteFa: "ترکیب تبلیغاتی بر پایهٔ تصویر نمایهٔ عمومی تلگرام؛ اسکرین‌شات محصول نیست.",
  },
  {
    id: "void-ads",
    slug: "void-ads",
    title: "Void Ads",
    titleFa: "Void Ads",
    category: "Browser extensions",
    categoryFa: projectCategoryLabels["Browser extensions"].fa,
    sourceStatus: "verified",
    description:
      "A browser extension for blocking ads and trackers, removing cookie-consent walls, and keeping separate browsing sessions.",
    descriptionFa:
      "افزونه‌ای برای مرورگر که تبلیغات و ردیاب‌ها را مسدود می‌کند، پنجره‌های رضایت کوکی را حذف می‌کند و نشست‌های مرور جداگانه نگه می‌دارد.",
    shortDesc:
      "A browser extension for ad and tracker blocking, consent-wall removal, and separate sessions.",
    shortDescFa: "افزونهٔ مرورگر برای مسدودسازی تبلیغات و ردیاب‌ها، حذف دیوار رضایت و جداسازی نشست‌ها.",
    repository: "https://github.com/ILIV007/Void-ads",
    site: "https://iliv007.github.io/Void-ads/",
    tags: ["Browser extension", "Ad blocking", "Privacy"],
    tagsFa: ["افزونهٔ مرورگر", "مسدودسازی تبلیغات", "حریم خصوصی"],
    image: "/images/portfolio/void-ads-promo.jpg",
    imageAlt: "The Void Ads shield-and-ring icon on a dark promotional background.",
    imageAltFa: "نماد سپر و حلقهٔ Void Ads روی پس‌زمینهٔ تبلیغاتی تیره.",
    imageFit: "cover",
    mediaNote: "Promotional artwork based on the official extension icon; not a product screenshot.",
    mediaNoteFa: "اثر تبلیغاتی بر پایهٔ نماد رسمی افزونه؛ اسکرین‌شات محصول نیست.",
  },
  {
    id: "prime-agent",
    slug: "prime-agent",
    title: "Prime Agent",
    titleFa: "Prime Agent",
    category: "Agent resources",
    categoryFa: projectCategoryLabels["Agent resources"].fa,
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
    imageAltFa:
      "تصویرسازی مفهومی انتزاعی از صفحه‌های شناور سرمه‌ای، فیروزه‌ای و بنفش که به هم پیوند خورده‌اند.",
    imageFit: "cover",
    mediaNote: conceptualMediaNote,
    mediaNoteFa: conceptualMediaNoteFa,
  },
  {
    id: "arkeen-serpent",
    slug: "arkeen-serpent",
    title: "Arkeen Serpent",
    titleFa: "Arkeen Serpent",
    category: "Apps & games",
    categoryFa: projectCategoryLabels["Apps & games"].fa,
    sourceStatus: "verified",
    description:
      "A space-themed arcade game that reimagines classic Snake and is also presented as a Telegram Mini App.",
    descriptionFa:
      "بازی آرکید فضایی که بازی کلاسیک Snake را بازآفرینی می‌کند و به‌صورت مینی‌اپ تلگرام نیز ارائه شده است.",
    shortDesc: "A space-themed Snake arcade game and Telegram Mini App.",
    shortDescFa: "بازی آرکید Snake با حال‌وهوای فضایی و مینی‌اپ تلگرام.",
    repository: "https://github.com/ILIV007/arkeen-serpent",
    site: "https://arkeen-serpent.pages.dev/",
    tags: ["Arcade game", "Telegram Mini App"],
    tagsFa: ["بازی آرکید", "مینی‌اپ تلگرام"],
  },
  {
    id: "cv-website",
    slug: "cv-website",
    title: "CV Website",
    titleFa: "CV Website",
    category: "Websites & portals",
    categoryFa: projectCategoryLabels["Websites & portals"].fa,
    sourceStatus: "verified",
    description:
      "A bilingual portfolio and CV presenting work in AI systems, automation workflows, and experimental software.",
    descriptionFa:
      "نمونه‌کار و رزومه‌ای دوزبانه برای معرفی کارها در سامانه‌های هوش مصنوعی، جریان‌های خودکارسازی و نرم‌افزارهای آزمایشی.",
    shortDesc: "A bilingual portfolio focused on AI systems and automation.",
    shortDescFa: "نمونه‌کاری دوزبانه با تمرکز بر سامانه‌های هوش مصنوعی و خودکارسازی.",
    repository: "https://github.com/ILIV007/Cv-website",
    site: "https://iliv007-cv.vercel.app",
    tags: ["Bilingual portfolio", "AI systems", "Automation"],
    tagsFa: ["نمونه‌کار دوزبانه", "سامانه‌های هوش مصنوعی", "خودکارسازی"],
  },
  {
    id: "donate",
    slug: "donate",
    title: "Donate",
    titleFa: "Donate",
    category: "Websites & portals",
    categoryFa: projectCategoryLabels["Websites & portals"].fa,
    sourceStatus: "verified",
    description:
      "A single-page peer-to-peer donation hub with payment-method choices and wallet-copy or QR options.",
    descriptionFa:
      "صفحه‌ای تک‌صفحه‌ای برای کمک همتا‌به‌همتا، با انتخاب روش پرداخت و امکان کپی آدرس کیف پول یا اسکن QR.",
    shortDesc: "A peer-to-peer donation hub with crypto payment options.",
    shortDescFa: "درگاه کمک همتا‌به‌همتا با گزینه‌های پرداخت رمزارزی.",
    repository: "https://github.com/ILIV007/Donate",
    site: "https://donate-iv.pages.dev/",
    tags: ["Donation hub", "Peer-to-peer", "Crypto"],
    tagsFa: ["درگاه کمک مالی", "همتا‌به‌همتا", "رمزارز"],
  },
  {
    id: "iliv007-profile",
    slug: "iliv007-profile",
    title: "ILIV007 Profile",
    titleFa: "نمایهٔ ILIV007",
    category: "Websites & portals",
    categoryFa: projectCategoryLabels["Websites & portals"].fa,
    sourceStatus: "verified",
    description:
      "A public developer profile centered on useful software projects, including bots, tools, and web apps.",
    descriptionFa:
      "نمایه‌ای عمومی از توسعه‌دهنده با تمرکز بر پروژه‌های نرم‌افزاری کاربردی، از جمله ربات‌ها، ابزارها و وب‌اپ‌ها.",
    shortDesc: "A developer profile for bots, tools, and web apps.",
    shortDescFa: "نمایه‌ای برای ربات‌ها، ابزارها و وب‌اپ‌ها.",
    repository: "https://github.com/ILIV007/ILIV007",
    tags: ["Software projects", "Bots & tools"],
    tagsFa: ["پروژه‌های نرم‌افزاری", "ربات‌ها و ابزارها"],
  },
  {
    id: "ilivir3-hub",
    slug: "ilivir3-hub",
    title: "ILIVIR3 Hub",
    titleFa: "درگاه ILIVIR3",
    category: "Websites & portals",
    categoryFa: projectCategoryLabels["Websites & portals"].fa,
    sourceStatus: "verified",
    description:
      "A responsive web portal that serves as a central entry point to the ILIVIR3 Telegram bot ecosystem and connected projects.",
    descriptionFa: "درگاه وب واکنش‌گرا برای دسترسی به زیست‌بوم ربات‌های تلگرام ILIVIR3 و پروژه‌های مرتبط.",
    shortDesc: "A responsive gateway for the ILIVIR3 Telegram bot ecosystem.",
    shortDescFa: "درگاهی واکنش‌گرا برای زیست‌بوم ربات‌های تلگرام ILIVIR3.",
    repository: "https://github.com/ILIV007/ILIVIR3-hub",
    site: "https://ilivir3.pages.dev/",
    tags: ["Web portal", "Telegram bots", "Project hub"],
    tagsFa: ["درگاه وب", "ربات‌های تلگرام", "هاب پروژه‌ها"],
  },
  {
    id: "ivai-app",
    slug: "ivai-app",
    title: "IVAI App",
    titleFa: "IVAI App",
    category: "AI & assistants",
    categoryFa: projectCategoryLabels["AI & assistants"].fa,
    sourceStatus: "verified",
    description:
      "An Android harness for configuring and executing bounded AI-agent workflows with user-controlled connections and credentials.",
    descriptionFa:
      "محیط اندرویدی برای پیکربندی و اجرای جریان‌های کاری محدود ایجنت‌های هوش مصنوعی با اتصال‌ها و اعتبارنامه‌های تحت کنترل کاربر.",
    shortDesc: "An Android harness for bounded AI-agent workflows.",
    shortDescFa: "محیط اندرویدی برای جریان‌های کاری محدود ایجنت‌های هوش مصنوعی.",
    repository: "https://github.com/ILIV007/IVAI-App",
    tags: ["Android", "AI agents", "BYOK"],
    tagsFa: ["اندروید", "ایجنت‌های هوش مصنوعی", "BYOK"],
  },
  {
    id: "lyra",
    slug: "lyra",
    title: "Lyra",
    titleFa: "Lyra",
    category: "AI & assistants",
    categoryFa: projectCategoryLabels["AI & assistants"].fa,
    sourceStatus: "verified",
    description:
      "A Telegram bot that turns rough ideas in any language into prompts for ChatGPT, Claude, Gemini, and other AI tools.",
    descriptionFa:
      "ربات تلگرامی که ایده‌های خام را به هر زبانی به پرامپت‌هایی برای ChatGPT، Claude، Gemini و ابزارهای دیگر تبدیل می‌کند.",
    shortDesc: "A multilingual Telegram bot for turning ideas into clearer AI prompts.",
    shortDescFa: "رباتی چندزبانه در تلگرام برای تبدیل ایده‌ها به پرامپت‌های روشن‌تر.",
    repository: "https://github.com/ILIV007/Lyra",
    telegramBot: "https://t.me/Lyra_IVbot",
    tags: ["Telegram bot", "Prompt engineering", "Multilingual"],
    tagsFa: ["ربات تلگرام", "مهندسی پرامپت", "چندزبانه"],
  },
  {
    id: "meridianfeed",
    slug: "meridianfeed",
    title: "MeridianFeed",
    titleFa: "MeridianFeed",
    category: "Automation & bots",
    categoryFa: projectCategoryLabels["Automation & bots"].fa,
    sourceStatus: "verified",
    description:
      "A pipeline for collecting V2Ray configurations, verifying candidates, and publishing batches through a Cloudflare Worker.",
    descriptionFa:
      "خط لوله‌ای برای گردآوری پیکربندی‌های V2Ray، بررسی گزینه‌ها و انتشار دسته‌ای از طریق Cloudflare Worker.",
    shortDesc: "A V2Ray configuration collection, verification, and publishing pipeline.",
    shortDescFa: "خط لولهٔ گردآوری، بررسی و انتشار پیکربندی‌های V2Ray.",
    repository: "https://github.com/ILIV007/MeridianFeed",
    tags: ["V2Ray", "Verification", "Cloudflare Workers"],
    tagsFa: ["V2Ray", "راستی‌آزمایی", "Cloudflare Workers"],
  },
  {
    id: "pixellores",
    slug: "pixellores",
    title: "pixellores",
    titleFa: "pixellores",
    category: "Editorial & publishing",
    categoryFa: projectCategoryLabels["Editorial & publishing"].fa,
    sourceStatus: "verified",
    description:
      "A Persian-language Telegram gaming editorial system for preparing and publishing channel content.",
    descriptionFa: "سامانه‌ای ویراستاری برای آماده‌سازی و انتشار محتوای بازی به زبان فارسی در کانال تلگرام.",
    shortDesc: "A Persian Telegram gaming editorial system.",
    shortDescFa: "سامانهٔ ویراستاری بازی‌های ویدیویی برای تلگرام فارسی.",
    repository: "https://github.com/ILIV007/pixellores",
    tags: ["Persian", "Gaming", "Editorial system"],
    tagsFa: ["فارسی", "بازی‌های ویدیویی", "سامانهٔ ویراستاری"],
  },
  {
    id: "proxiv3",
    slug: "proxiv3",
    title: "Proxiv3",
    titleFa: "Proxiv3",
    category: "Automation & bots",
    categoryFa: projectCategoryLabels["Automation & bots"].fa,
    sourceStatus: "verified",
    description:
      "A Telegram MTProto proxy-distribution bot paired with a proxy collection and verification pipeline.",
    descriptionFa: "ربات تلگرامی برای توزیع پراکسی MTProto، همراه با خط لولهٔ گردآوری و بررسی پراکسی‌ها.",
    shortDesc: "A Telegram MTProto proxy bot with a verification pipeline.",
    shortDescFa: "ربات پراکسی MTProto در تلگرام با خط لولهٔ راستی‌آزمایی.",
    repository: "https://github.com/ILIV007/Proxiv3",
    telegramBot: "https://t.me/Prox_IVbot",
    tags: ["Telegram bot", "MTProto", "Verification"],
    tagsFa: ["ربات تلگرام", "MTProto", "راستی‌آزمایی"],
  },
  {
    id: "smart-alarm-iot",
    slug: "smart-alarm-iot",
    title: "Smart Alarm IoT",
    titleFa: "Smart Alarm IoT",
    category: "Systems & data",
    categoryFa: projectCategoryLabels["Systems & data"].fa,
    sourceStatus: "verified",
    description:
      "An embedded alarm system combining ATmega328P and ESP8266 hardware with a Flask monitoring and control service.",
    descriptionFa:
      "سامانهٔ هشدار نهفته که سخت‌افزار ATmega328P و ESP8266 را با سرویس پایش و کنترل مبتنی بر Flask ترکیب می‌کند.",
    shortDesc: "An embedded alarm system with a Flask monitoring and control service.",
    shortDescFa: "سامانهٔ هشدار نهفته با سرویس پایش و کنترل Flask.",
    repository: "https://github.com/ILIV007/Smart-Alarm-IoT",
    tags: ["ATmega328P", "ESP8266", "Flask"],
    tagsFa: ["ATmega328P", "ESP8266", "Flask"],
  },
  {
    id: "store-management-sql",
    slug: "store-management-sql",
    title: "Store Management SQL",
    titleFa: "Store Management SQL",
    category: "Systems & data",
    categoryFa: projectCategoryLabels["Systems & data"].fa,
    sourceStatus: "verified",
    description: "A normalized SQL Server database project for store, inventory, and sales management.",
    descriptionFa: "پروژهٔ پایگاه دادهٔ نرمال‌شدهٔ SQL Server برای مدیریت فروشگاه، موجودی و فروش.",
    shortDesc: "A SQL Server database for store, inventory, and sales workflows.",
    shortDescFa: "پایگاه دادهٔ SQL Server برای جریان‌های کاری فروشگاه، موجودی و فروش.",
    repository: "https://github.com/ILIV007/Store-Management-SQL",
    tags: ["SQL Server", "Inventory", "Sales"],
    tagsFa: ["SQL Server", "موجودی", "فروش"],
  },
  {
    id: "tradeagentiv",
    slug: "tradeagentiv",
    title: "TradeAgent IV",
    titleFa: "TradeAgent IV",
    category: "Automation & bots",
    categoryFa: projectCategoryLabels["Automation & bots"].fa,
    sourceStatus: "verified",
    description:
      "A serverless cryptocurrency intelligence system that publishes scheduled market updates to Telegram and responds in private chats.",
    descriptionFa:
      "سامانه‌ای serverless برای اطلاعات بازار رمزارز که به‌روزرسانی‌های زمان‌بندی‌شده را در تلگرام منتشر می‌کند و در گفت‌وگوهای خصوصی پاسخ می‌دهد.",
    shortDesc: "A serverless cryptocurrency intelligence system with Telegram updates.",
    shortDescFa: "سامانهٔ اطلاعات بازار رمزارز serverless با به‌روزرسانی‌های تلگرام.",
    repository: "https://github.com/ILIV007/TradeAgentIV",
    telegramChannel: "https://t.me/TradeAgentIV",
    tags: ["Cloudflare Workers", "Crypto markets", "Telegram"],
    tagsFa: ["Cloudflare Workers", "بازار رمزارز", "تلگرام"],
  },
  {
    id: "win-opt",
    slug: "win-opt",
    title: "win-opt",
    titleFa: "win-opt",
    category: "Windows utilities",
    categoryFa: projectCategoryLabels["Windows utilities"].fa,
    sourceStatus: "verified",
    description:
      "A PowerShell terminal wizard for Windows health checks, cleanup, optimization, and diagnostics using built-in commands.",
    descriptionFa:
      "ابزاری مرحله‌ای در PowerShell برای بررسی سلامت، پاک‌سازی، بهینه‌سازی و عیب‌یابی ویندوز با فرمان‌های داخلی.",
    shortDesc: "A PowerShell wizard for Windows health checks and cleanup.",
    shortDescFa: "ابزار مرحله‌ای PowerShell برای بررسی سلامت و پاک‌سازی ویندوز.",
    repository: "https://github.com/ILIV007/win-opt",
    site: "https://iliv007.github.io/win-opt/",
    tags: ["PowerShell", "Windows 10/11", "Diagnostics"],
    tagsFa: ["PowerShell", "Windows 10/11", "عیب‌یابی"],
  },
  {
    id: "zoom-salk",
    slug: "zoom-salk",
    title: "Zoom SALK",
    titleFa: "Zoom SALK",
    category: "Research & vision",
    categoryFa: projectCategoryLabels["Research & vision"].fa,
    sourceStatus: "verified",
    description:
      "A computer-vision study combining SALK-Net analysis with practical ZoomNeXt evaluation and test-time augmentation for camouflaged object detection.",
    descriptionFa:
      "پژوهشی در بینایی ماشین که تحلیل SALK-Net را با ارزیابی عملی ZoomNeXt و افزایش داده در زمان آزمون برای تشخیص اشیای استتارشده ترکیب می‌کند.",
    shortDesc: "A ZoomNeXt evaluation and test-time-augmentation study for camouflaged object detection.",
    shortDescFa: "پژوهش ارزیابی ZoomNeXt و افزایش داده در زمان آزمون برای تشخیص اشیای استتارشده.",
    repository: "https://github.com/ILIV007/Zoom-SALK",
    tags: ["Computer vision", "Object detection", "Test-time augmentation"],
    tagsFa: ["بینایی ماشین", "تشخیص شیء", "افزایش داده در زمان آزمون"],
  },
  {
    id: "sity-launch",
    slug: "sity-launch",
    title: "Launch",
    titleFa: "Launch",
    category: "Websites & portals",
    categoryFa: projectCategoryLabels["Websites & portals"].fa,
    sourceStatus: "verified",
    description:
      "A fictional workspace demo for turning a product release into one clear story, one coordinated crew, and visible next moves.",
    descriptionFa:
      "دمویی از فضای کاری خیالی برای تبدیل عرضهٔ محصول به داستانی روشن، گروهی هماهنگ و گام‌های بعدی مشخص.",
    shortDesc: "A fictional workspace demo for mapping a product launch and its next moves.",
    shortDescFa: "دمویی از فضای کاری خیالی برای نقشه‌ریزی عرضهٔ محصول و گام‌های بعدی آن.",
    site: "https://sity-launch.pages.dev/",
    tags: ["Sity", "Concept demo", "Launch planning"],
    tagsFa: ["Sity", "دموی مفهومی", "برنامه‌ریزی عرضه"],
    image: "/images/portfolio/sity-launch.webp",
    imageAlt: "Screenshot of the Launch concept site and its fictional launch-planning workspace demo.",
    imageAltFa: "نمایی از وب‌سایت مفهومی Launch و دموی فضای کاری خیالی آن برای برنامه‌ریزی عرضهٔ محصول.",
    imageFit: "cover",
    mediaNote: "Screenshot of the live concept site; the workspace and board are illustrative.",
    mediaNoteFa: "نمایی از وب‌سایت مفهومی زنده؛ فضای کاری و تابلوی آن نمونه‌سازی‌شده‌اند.",
  },
  {
    id: "sity-pulse",
    slug: "sity-pulse",
    title: "Pulse",
    titleFa: "Pulse",
    category: "Systems & data",
    categoryFa: projectCategoryLabels["Systems & data"].fa,
    sourceStatus: "verified",
    description:
      "An analytics dashboard demo with synthetic event data for activation, retention, and user-journey signals.",
    descriptionFa:
      "دموی داشبورد تحلیلی با داده‌های ساختگی برای نمایش فعال‌سازی، ماندگاری و نشانه‌های مسیر کاربر.",
    shortDesc: "A synthetic-data dashboard for activation, retention, and journey health.",
    shortDescFa: "داشبوردی با داده‌های ساختگی برای فعال‌سازی، ماندگاری و سلامت مسیر کاربر.",
    site: "https://sity-pulse.pages.dev/",
    tags: ["Sity", "Analytics", "Synthetic data"],
    tagsFa: ["Sity", "تحلیل داده", "داده‌های ساختگی"],
    image: "/images/portfolio/sity-pulse.webp",
    imageAlt: "Screenshot of Pulse's dashboard showing synthetic activation, retention, and journey metrics.",
    imageAltFa: "نمایی از داشبورد Pulse با سنجه‌های ساختگی فعال‌سازی، ماندگاری و مسیر کاربر.",
    imageFit: "cover",
    mediaNote: "Screenshot of the live dashboard demo; all displayed analytics are synthetic.",
    mediaNoteFa: "نمایی از دموی زندهٔ داشبورد؛ همهٔ داده‌های تحلیلی نمایش‌داده‌شده ساختگی‌اند.",
  },
  {
    id: "sity-atlas",
    slug: "sity-atlas",
    title: "Atlas",
    titleFa: "Atlas",
    category: "Websites & portals",
    categoryFa: projectCategoryLabels["Websites & portals"].fa,
    sourceStatus: "verified",
    description:
      "An interactive spatial gallery presenting five sample visual field notes in an orbital archive.",
    descriptionFa: "گالری فضایی تعاملی برای نمایش پنج یادداشت میدانی بصریِ نمونه در آرشیوی مداری.",
    shortDesc: "An interactive gallery of five sample visual field notes.",
    shortDescFa: "گالری تعاملیِ پنج یادداشت میدانی بصریِ نمونه.",
    site: "https://sity-atlas.pages.dev/",
    tags: ["Sity", "Interactive gallery", "Visual field notes"],
    tagsFa: ["Sity", "گالری تعاملی", "یادداشت‌های میدانی بصری"],
    image: "/images/portfolio/sity-atlas.webp",
    imageAlt: "Screenshot of Atlas's spatial gallery showing the first sample visual field note.",
    imageAltFa: "نمایی از گالری فضایی Atlas با نخستین یادداشت میدانی بصریِ نمونه.",
    imageFit: "cover",
    mediaNote: "Screenshot of the live interactive gallery; the displayed pieces are sample field notes.",
    mediaNoteFa: "نمایی از گالری تعاملی زنده؛ آثار نمایش‌داده‌شده یادداشت‌های میدانی نمونه‌اند.",
  },
  {
    id: "sity-learn",
    slug: "sity-learn",
    title: "Learn",
    titleFa: "Learn",
    category: "Editorial & publishing",
    categoryFa: projectCategoryLabels["Editorial & publishing"].fa,
    sourceStatus: "verified",
    description:
      "A sample editorial learning library for essays, field notes, and short courses; its page content is fictional.",
    descriptionFa:
      "کتابخانهٔ آموزشی و ویراستاریِ نمونه برای جستارها، یادداشت‌های میدانی و دوره‌های کوتاه؛ محتوای صفحه خیالی است.",
    shortDesc: "A sample library of essays, field notes, and short courses.",
    shortDescFa: "کتابخانه‌ای نمونه از جستارها، یادداشت‌های میدانی و دوره‌های کوتاه.",
    site: "https://sity-learn.pages.dev/",
    tags: ["Sity", "Editorial", "Learning library"],
    tagsFa: ["Sity", "ویراستاری", "کتابخانهٔ آموزشی"],
    image: "/images/portfolio/sity-learn.webp",
    imageAlt: "Screenshot of Learn's sample learning library landing page with an editorial reading image.",
    imageAltFa: "نمایی از صفحهٔ آغازین کتابخانهٔ آموزشی نمونهٔ Learn همراه با تصویر مطالعه.",
    imageFit: "cover",
    mediaNote: "Screenshot of the live library demo; all page content is fictional sample material.",
    mediaNoteFa: "نمایی از دموی زندهٔ کتابخانه؛ همهٔ محتوای صفحه مطالب نمونه و خیالی‌اند.",
  },
  {
    id: "sity-flow",
    slug: "sity-flow",
    title: "Flow",
    titleFa: "Flow",
    category: "Websites & portals",
    categoryFa: projectCategoryLabels["Websites & portals"].fa,
    sourceStatus: "verified",
    description:
      "A local guided-intake demo for shaping a service request; its form stays in the current tab and sends nothing.",
    descriptionFa:
      "دمویی محلی برای راهنمایی در ثبت درخواست خدمات؛ فرم در همین زبانه می‌ماند و چیزی ارسال نمی‌کند.",
    shortDesc: "A local-only guided intake demo for clarifying service requests.",
    shortDescFa: "دموی راهنمای محلی برای روشن‌کردن درخواست‌های خدماتی.",
    site: "https://sity-flow.pages.dev/",
    tags: ["Sity", "Guided intake", "Local-only demo"],
    tagsFa: ["Sity", "ثبت درخواست راهنمایی‌شده", "دموی محلی"],
    image: "/images/portfolio/sity-flow.webp",
    imageAlt: "Screenshot of Flow's local intake demo with request lanes and a current-tab notice.",
    imageAltFa: "نمایی از دموی ثبت درخواست محلی Flow با دسته‌های درخواست و یادداشتِ همین زبانه.",
    imageFit: "cover",
    mediaNote: "Screenshot of the live local demo; form content stays in this tab and nothing is sent.",
    mediaNoteFa: "نمایی از دموی محلی زنده؛ محتوای فرم در همین زبانه می‌ماند و چیزی ارسال نمی‌شود.",
  },
  {
    id: "eggino",
    slug: "eggino",
    title: "Eggino",
    titleFa: "Eggino",
    category: "Pending verification",
    categoryFa: projectCategoryLabels["Pending verification"].fa,
    sourceStatus: "pending",
  },
];

const featuredProjectSlugs = new Set(["ivai-bot", "void-ads", "prime-agent"]);

export const getProjectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
export const getFeatured = () => projects.filter((project) => featuredProjectSlugs.has(project.slug));
export const getProjectsByCategory = (category: ProjectFilterCategory) =>
  category === "All" ? projects : projects.filter((project) => project.category === category);
export const getByCategory = (category: ProjectCategory) => getProjectsByCategory(category);
