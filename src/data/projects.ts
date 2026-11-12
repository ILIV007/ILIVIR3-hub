export type ProjectStatus = "Active" | "Beta" | "Archived" | "In Development";
export type ProjectCategory = "AI" | "Finance" | "Game" | "Web" | "Tool" | "Trading";

export interface Project {
  id: string;
  slug: string;
  title: string;
  titleFa: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  descriptionFa: string;
  shortDesc: string;
  shortDescFa: string;
  github?: string;
  demo?: string;
  telegram?: string;
  tags: string[];
  featured?: boolean;
  /** When the project was first released (YYYY-MM). */
  released?: string;
  /** Latest version label shown in the UI. */
  version?: string;
}

export const projects: Project[] = [
  // ─────────────────────────────────────────────────────────────────
  // FEATURED — AI & Telegram bots
  // ─────────────────────────────────────────────────────────────────

  {
    id: "1",
    slug: "ai-admin",
    title: "AI Admin",
    titleFa: "AI Admin",
    category: "AI",
    status: "Active",
    version: "3.5.0",
    released: "2026-01",
    description:
      "A Telegram channel content-processing bot built on Cloudflare Workers. Accepts raw posts in private chat, cleans them, rewrites them with AI (Gemini or OpenRouter), formats them with HTML, and publishes them to your channel — with rich messages, spread scheduling, and an album queue. Prompts are carried byte-for-byte, never rewritten. Runs 100% on the free tier — no servers, no databases, no monthly bill. Live example: @ILIVIR3 channel on Telegram.",
    descriptionFa:
      "ربات پردازش محتوای کانال تلگرام روی Cloudflare Workers. پست‌های خام را در چت خصوصی دریافت می‌کند، پاکسازی و با AI (Gemini یا OpenRouter) بازنویسی می‌کند، با HTML فرمت می‌کند و در کانال شما منتشر می‌کند — با پیام‌های ریچ، زمان‌بندی گسترده و صف آلبوم. پرامپت‌ها بایت‌به‌بایت حفظ می‌شوند و هرگز بازنویسی نمی‌شوند. کل سیستم روی لایه رایگان Cloudflare Workers اجرا می‌شود — بدون سرور، بدون دیتابیس، بدون قبض ماهانه. نمونه واقعی استفاده: کانال @ILIVIR3 در تلگرام.",
    shortDesc: "Telegram channel editor — rich posts, smart scheduling",
    shortDescFa: "ادیتور کانال تلگرام — پست ریچ، زمان‌بندی هوشمند",
    github: "https://github.com/ILIV007/AI-admin",
    telegram: "https://t.me/ILIVIR3",
    tags: ["Telegram", "Gemini", "OpenRouter", "Cloudflare Workers", "AI"],
    featured: true,
  },

  {
    id: "2",
    slug: "tradeagent-iv",
    title: "TradeAgent IV",
    titleFa: "TradeAgent IV",
    category: "Finance",
    status: "Active",
    version: "6.1.11",
    released: "2024-03",
    description:
      "Serverless cryptocurrency intelligence system on Cloudflare Workers. Automates the @TradeAgentIV Telegram channel with a flagship AI market analysis (verdict, drivers, scenarios, invalidation), a macro calendar, a morning brief, top movers, and price snapshots. Multi-model AI failover across Workers AI, Gemini, Groq, and OpenRouter, with bilingual EN/FA output. A lean CPU diet keeps every cron tick inside the free plan's 10ms budget.",
    descriptionFa:
      "سیستم هوشمند سرورلس ارز دیجیتال روی Cloudflare Workers. کانال تلگرام @TradeAgentIV را با تحلیل پرچم‌دار AI بازار (حکم، محرک‌ها، سناریوها، ابطال)، تقویم ماکرو، بریف صبحگاهی، برترین‌های بازار و اسنپ‌شات قیمت به‌صورت خودکار اداره می‌کند. فیل‌اور چندمدلی AI بین Workers AI، Gemini، Groq و OpenRouter با خروجی دوزبانه EN/FA. رژیم سبک CPU هر تیک کرون را در بودجه ۱۰ میلی‌ثانیه‌ای پلن رایگان نگه می‌دارد.",
    shortDesc: "Flagship AI market analysis + macro calendar + briefs",
    shortDescFa: "تحلیل پرچم‌دار AI بازار + تقویم ماکرو + بریف",
    github: "https://github.com/ILIV007/TradeAgentIV",
    telegram: "https://t.me/TradeAgentIV",
    tags: ["Trading", "AI", "Gemini", "Cloudflare Workers", "Crypto", "Finance"],
    featured: true,
  },

  {
    id: "3",
    slug: "lyra",
    title: "Lyra",
    titleFa: "Lyra",
    category: "AI",
    status: "Active",
    version: "1.0",
    released: "2026-02",
    description:
      "AI Prompt Optimizer Telegram bot built on Cloudflare Workers. Takes raw user input and turns it into optimized, professional-grade prompts for any AI platform. Uses a 4-D methodology (Deconstruct → Diagnose → Develop → Deliver) to analyze intent, fill gaps, and produce structured prompts with copy-friendly code blocks. Multilingual: English, Persian, Russian. Test it live: @Lyra_IVbot on Telegram.",
    descriptionFa:
      "ربات بهینه‌ساز پرامپت AI تلگرام روی Cloudflare Workers. ورودی خام کاربر را به پرامپت حرفه‌ای و بهینه برای هر پلتفرم AI تبدیل می‌کند. از روش‌شناسی ۴ مرحله‌ای (Deconstruct → Diagnose → Develop → Deliver) برای تحلیل intent، پر کردن شکاف‌ها و تولید پرامپت ساختاریافته با بلاک‌های کپی کد استفاده می‌کند. چندزبانه: انگلیسی، فارسی، روسی. تست زنده: @Lyra_IVbot در تلگرام.",
    shortDesc: "AI prompt optimizer with 4-D methodology",
    shortDescFa: "بهینه‌ساز پرامپت AI با روش ۴ مرحله‌ای",
    github: "https://github.com/ILIV007/Lyra",
    telegram: "https://t.me/Lyra_IVbot",
    tags: ["Telegram", "AI", "OpenRouter", "Cloudflare Workers", "Prompt"],
    featured: true,
  },

  {
    id: "4",
    slug: "arkeen-serpent",
    title: "Arkeen Serpent",
    titleFa: "آرکین سرپنت",
    category: "Game",
    status: "Active",
    version: "2.3",
    released: "2024-06",
    description:
      "Modern space-themed arcade game that reimagines the classic Snake gameplay. Built as a high-performance web application and seamlessly integrated as a Telegram Mini App. Features 4 difficulty levels (Easy to Insane), 5 unique visual realms (Void, Moon, Emerald, Crimson, Royal), combo system, and beautifully crafted cosmic environments.",
    descriptionFa:
      "بازی آرکید فضایی مدرن که گیم‌پلی کلاسیک مار را بازطراحی می‌کند. ساخته‌شده به عنوان وب‌اپلیکیشن پرسرعت و یکپارچه با Telegram Mini App. دارای ۴ سطح سختی (از آسان تا Insane)، ۵ قلمرو بصری منحصربه‌فرد (Void، Moon، Emerald، Crimson، Royal)، سیستم کمبو و محیط‌های کیهانی زیبا.",
    shortDesc: "Space-themed Snake arcade + Telegram Mini App",
    shortDescFa: "بازی مار فضایی + Telegram Mini App",
    github: "https://github.com/ILIV007/arkeen-serpent",
    demo: "https://arkeen-serpent.pages.dev",
    tags: ["JavaScript", "Canvas", "Game", "Telegram Mini App"],
    featured: true,
  },

  {
    id: "13",
    slug: "proxiv3",
    title: "Proxiv3",
    titleFa: "Proxiv3",
    category: "Tool",
    status: "Active",
    version: "Live",
    released: "2026-11",
    description:
      "MTProto proxy bot with a fully independent verifier pipeline — its own registry, GitHub Actions verifier, and a worker that serves only its own proxy pool. Deep-verifies every proxy, keeps only the best-quality servers, and auto-posts them to the channel in bursts, one country per post. Live: @Prox_IVbot on Telegram, channel @Proxiv3.",
    descriptionFa:
      "ربات پروکسی MTProto با خط لوله اعتبارسنجی کاملاً مستقل — رجیستری خودش، وریفایر GitHub Actions و ورکری که فقط استخر پروکسی خودش را سرو می‌کند. هر پروکسی را عمیق بررسی می‌کند، فقط بهترین سرورها را نگه می‌دارد و به‌صورت خودکار در کانال منتشر می‌کند؛ یک کشور در هر پست. زنده: @Prox_IVbot در تلگرام، کانال @Proxiv3.",
    shortDesc: "MTProto proxy bot — verified live pool",
    shortDescFa: "ربات پروکسی MTProto — استخر زنده اعتبارسنجی‌شده",
    github: "https://github.com/ILIV007/Proxiv3",
    telegram: "https://t.me/Prox_IVbot",
    tags: ["Telegram", "MTProto", "Proxy", "Cloudflare Workers"],
    featured: true,
  },

  // ─────────────────────────────────────────────────────────────────
  // FEATURED — Content engines & platforms
  // ─────────────────────────────────────────────────────────────────

  {
    id: "5",
    slug: "fredy-admin",
    title: "Fredy",
    titleFa: "Fredy",
    category: "AI",
    status: "Active",
    version: "14.3.2",
    released: "2026-03",
    description:
      "Autonomous AI tech-news publisher for the @ILIVIR3 Telegram channel, built on Cloudflare Workers + KV. Publishes a daily arXiv Paper of the Day, NASA APOD, music, and a Creator series of person-photo edit prompts (Mon/Wed/Fri), with a Persian normalizer for clean FA copy, a negative cache, and parallel category generation to stay inside the free tier.",
    descriptionFa:
      "ناشر خودکار اخبار تکنولوژی با AI برای کانال تلگرام @ILIVIR3، ساخته‌شده روی Cloudflare Workers و KV. روزانه Paper of the Day از arXiv، NASA APOD، موزیک و سری Creator با پرامپت‌های ویرایش عکس شخصی (دوشنبه/چهارشنبه/جمعه) منتشر می‌کند؛ با نرمال‌ساز فارسی برای متن تمیز، کش منفی و تولید موازی دسته‌ها برای ماندن در پلن رایگان.",
    shortDesc: "Autonomous AI tech-news publisher",
    shortDescFa: "ناشر خودکار اخبار تکنولوژی با AI",
    github: "https://github.com/ILIV007/Fredy-admin",
    telegram: "https://t.me/ILIVIR3",
    tags: ["Telegram", "AI", "Gemini", "Cloudflare Workers", "Content", "Plugin"],
    featured: true,
  },

  // ─────────────────────────────────────────────────────────────────
  // OTHER PROJECTS
  // ─────────────────────────────────────────────────────────────────

  {
    id: "8",
    slug: "ivai-bot",
    title: "IVAI Bot",
    titleFa: "IVAI Bot",
    category: "AI",
    status: "Active",
    version: "3.7.9",
    released: "2024-01",
    description:
      "AI assistant bot for the @ILIVIR3 channel and groups, running on Cloudflare Workers. Writes short fun/analysis comments on channel posts (Qwen3) and replies in groups (GLM Flash), triggered by channel posts, replies to its own messages, and mentions. Silent everywhere else.",
    descriptionFa:
      "ربات دستیار AI برای کانال و گروه‌های @ILIVIR3 روی Cloudflare Workers. روی پست‌های کانال کامنت‌های کوتاه سرگرم‌کننده/تحلیلی می‌نویسد (Qwen3) و در گروه‌ها پاسخ می‌دهد (GLM Flash)؛ با پست کانال، ریپلای به پیام‌های خودش و منشن فعال می‌شود و بقیه‌جا ساکت است.",
    shortDesc: "AI comment + reply bot for @ILIVIR3",
    shortDescFa: "ربات کامنت و پاسخ AI برای @ILIVIR3",
    github: "https://github.com/ILIV007/IVAI-bot",
    telegram: "https://t.me/IVAI_LLM_bot",
    tags: ["Telegram", "AI", "Cloudflare Workers", "Qwen", "GLM"],
    featured: false,
  },

  {
    id: "9",
    slug: "donate-platform",
    title: "Donate Platform",
    titleFa: "پلتفرم دونیشن",
    category: "Web",
    status: "Active",
    version: "1.0",
    released: "2025-06",
    description:
      "Redesigned crypto donation page for open-source projects. Four wallets — BTC, BNB, USDT (TRC20) and TRX — with QR codes, one-tap copy, and an EN/FA interface. Live at donate-iv.pages.dev.",
    descriptionFa:
      "صفحه دونیشن کریپتویی بازطراحی‌شده برای پروژه‌های متن‌باز. چهار کیف پول — BTC، BNB، USDT (TRC20) و TRX — با QR کد، کپی تک‌ضربه‌ای و رابط دوزبانه EN/FA. زنده در donate-iv.pages.dev.",
    shortDesc: "Crypto donations — BTC, BNB, USDT, TRX",
    shortDescFa: "دونیشن کریپتو — BTC، BNB، USDT، TRX",
    github: "https://github.com/ILIV007/Donate",
    demo: "https://donate-iv.pages.dev/",
    tags: ["Crypto", "Donation", "Web"],
    featured: false,
  },

  {
    id: "12",
    slug: "ilivir3-hub",
    title: "ILIVIR3 HUB",
    titleFa: "ILIVIR3 HUB",
    category: "Web",
    status: "Active",
    version: "11.5.1",
    released: "2025-01",
    description:
      "The Central Portal for ILIVIR3 Telegram Bot & Projects. Modern, responsive single-page application deployed on Cloudflare Pages. Bilingual (EN/FA) with full RTL support, glassmorphism UI, 3D hero scene, code-splitting, lazy-loaded routes, and SEO-ready with Open Graph, Twitter Card, JSON-LD structured data.",
    descriptionFa:
      "پورتال مرکزی ربات و پروژه‌های ILIVIR3. اپلیکیشن تک‌صفحه‌ای مدرن و ریسپانسیو روی Cloudflare Pages. دوزبانه (EN/FA) با پشتیبانی کامل RTL، رابط کاربری glassmorphism، صحنه هیرو ۳D، code-splitting، مسیرهای lazy-loaded و آماده SEO با Open Graph، Twitter Card و JSON-LD.",
    shortDesc: "Central hub for ILIVIR3 ecosystem",
    shortDescFa: "هاب مرکزی اکوسیستم ILIVIR3",
    github: "https://github.com/ILIV007/ILIVIR3-hub",
    demo: "https://ilivir3.pages.dev",
    telegram: "https://t.me/ILIVIR3",
    tags: ["React", "TypeScript", "Tailwind", "Three.js", "Cloudflare Pages"],
    featured: false,
  },

  {
    id: "14",
    slug: "prime-skill",
    title: "Prime Skill",
    titleFa: "Prime Skill",
    category: "Tool",
    status: "Active",
    released: "2026-11",
    description:
      "Curated public collection of 84 genuinely useful agent skills in 7 categories, plus a separate Recommended MCPs shelf (capped at 12, one per job). Browsable by humans and agents, with a machine-readable manifest generating the README tables. Strict entry rules: real SKILL.md, maintained, paid dependencies labelled.",
    descriptionFa:
      "مجموعهٔ عمومی منتخب ۸۴ مهارت واقعاً کاربردی ایجنت در ۷ دسته، به‌علاوه قفسهٔ جداگانه MCPهای پیشنهادی (سقف ۱۲، یکی برای هر کار). قابل مرور برای انسان و ایجنت، با مانیفست ماشین‌خوان که جدول‌های README را می‌سازد. قوانین سخت ورود: SKILL.md واقعی، نگهداری‌شده، وابستگی‌های پولی برچسب‌خورده.",
    shortDesc: "Curated collection of 84 agent skills",
    shortDescFa: "مجموعه منتخب ۸۴ مهارت ایجنت",
    github: "https://github.com/ILIV007/prime-skill",
    demo: "https://iliv007.github.io/prime-skill/",
    tags: ["AI", "Agents", "Skills", "MCP", "Open Source"],
    featured: true,
  },

  {
    id: "15",
    slug: "ivai-app",
    title: "IVAI App",
    titleFa: "IVAI App",
    category: "Web",
    status: "In Development",
    description:
      "Companion web app for the IVAI assistant ecosystem — public and pinned on the profile, currently being completed.",
    descriptionFa:
      "وب‌اپ همراه اکوسیستم دستیار IVAI — عمومی و پین‌شده در پروفایل، در حال تکمیل.",
    shortDesc: "IVAI companion web app",
    shortDescFa: "وب‌اپ همراه IVAI",
    github: "https://github.com/ILIV007/IVAI-App",
    tags: ["React", "AI", "Web"],
    featured: false,
  },
];

export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const getFeatured = () => projects.filter((p) => p.featured);
export const getActive = () => projects.filter((p) => p.status === "Active");
export const getByCategory = (cat: ProjectCategory) => projects.filter((p) => p.category === cat);
