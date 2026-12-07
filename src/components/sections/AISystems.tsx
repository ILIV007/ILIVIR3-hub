import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { SectionTitle } from "@components/ui/SectionTitle";
import { Badge } from "@components/ui/Badge";
import { Button } from "@components/ui/Button";
import { projects } from "@data/projects";
import type { Project } from "@data/projects";
import {
  Bot,
  Brain,
  Zap,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { TelegramIcon } from "@components/ui/TelegramIcon";
import { useLang } from "@context/useLang";

interface AiFeature {
  icon: typeof Brain;
  title: string;
  titleFa: string;
  desc: string;
  descFa: string;
  accent: "cyan" | "purple";
}

const features: AiFeature[] = [
  {
    icon: Brain,
    title: "Telegram AI",
    titleFa: "هوش مصنوعی تلگرام",
    desc: "IVAI Bot's public repository documents the Telegram assistant and its intended workflows.",
    descFa: "مخزن عمومی IVAI Bot دستیار تلگرام و جریان‌های کاری موردنظر آن را مستند می‌کند.",
    accent: "cyan",
  },
  {
    icon: MessageSquare,
    title: "Browser extension",
    titleFa: "افزونهٔ مرورگر",
    desc: "Void Ads' README describes ad blocking, consent-prompt rejection, and separate browsing identities.",
    descFa: "README پروژهٔ Void Ads مسدودسازی تبلیغات، رد درخواست‌های رضایت و هویت‌های مرور جداگانه را شرح می‌دهد.",
    accent: "purple",
  },
  {
    icon: Zap,
    title: "Agent skills",
    titleFa: "مهارت‌های ایجنت",
    desc: "Prime Agent presents a curated skill collection with a machine-readable manifest.",
    descFa: "Prime Agent مجموعه‌ای گزینش‌شده از مهارت‌ها را همراه با مانیفست ماشین‌خوان ارائه می‌کند.",
    accent: "cyan",
  },
  {
    icon: Sparkles,
    title: "Verification status",
    titleFa: "وضعیت راستی‌آزمایی",
    desc: "Eggino remains listed by name only until a public source can be verified.",
    descFa: "Eggino فقط با نام نمایش داده می‌شود تا زمانی که منبع عمومی آن قابل‌راستی‌آزمایی باشد.",
    accent: "purple",
  },
];

const accentText: Record<"cyan" | "purple", string> = {
  cyan: "text-accent-cyan",
  purple: "text-accent-purple",
};

const accentBg: Record<"cyan" | "purple", string> = {
  cyan: "bg-accent-cyan/10",
  purple: "bg-accent-purple/10",
};

const accentBorder: Record<"cyan" | "purple", string> = {
  cyan: "hover:border-accent-cyan/30",
  purple: "hover:border-accent-purple/30",
};

export function AISystems() {
  const { t, lang, dir } = useLang();
  const arrow = dir === "rtl" ? <ArrowRight className="w-3.5 h-3.5 rotate-180" /> : <ArrowRight className="w-3.5 h-3.5" />;
  const spotlight: Project[] = projects.filter((project) => project.slug === "ivai-bot");

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          title={t("Public projects", "پروژه‌های عمومی")}
          subtitle={t("Evidence-backed work across Telegram AI, browser tools, and agent resources", "کارهای مستند در زمینهٔ هوش مصنوعی تلگرام، ابزارهای مرورگر و منابع ایجنت")}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {spotlight.map((bot, i) => {
            const Icon = bot.category === "AI & assistants" ? Zap : Bot;
            const accent = bot.category === "AI & assistants" ? "purple" : "cyan";
            return (
              <motion.div
                key={bot.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 2) * 0.1 }}
                className={`relative min-w-0 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md p-6 ${accentBorder[accent]} transition-colors`}
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className={`shrink-0 p-3 rounded-xl ${accentBg[accent]} ${accentText[accent]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="text-lg font-bold text-white">{lang === "fa" ? bot.titleFa : bot.title}</h3>
                      <Badge variant="info">{lang === "fa" ? bot.categoryFa : bot.category}</Badge>
                    </div>
                    <p className="text-navy-300 text-sm leading-relaxed line-clamp-3">
                      {lang === "fa" ? bot.shortDescFa : bot.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 flex-wrap">
                  {bot.telegramBot && (
                    <Button
                      href={bot.telegramBot}
                      variant={accent === "cyan" ? "primary" : "secondary"}
                      size="sm"
                      icon={<TelegramIcon className="w-3.5 h-3.5" />}
                    >
                      {t("Open Bot", "باز کردن ربات")}
                    </Button>
                  )}
                  {bot.repository && (
                    <Button href={bot.repository} variant="ghost" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                      {t("Source", "منبع")}
                    </Button>
                  )}
                  <Link
                    to={`/project/${bot.slug}`}
                    className="text-xs text-navy-400 hover:text-accent-cyan transition-colors inline-flex items-center gap-1 ms-auto"
                  >
                    {t("Details", "جزئیات")} {arrow}
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className={`min-w-0 p-4 rounded-xl bg-white/5 border border-white/5 ${accentBorder[feature.accent]} transition-colors`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={`w-4 h-4 ${accentText[feature.accent]}`} />
                  <h4 className="text-sm font-semibold text-white">{lang === "fa" ? feature.titleFa : feature.title}</h4>
                </div>
                <p className="text-xs text-navy-400 leading-relaxed">
                  {lang === "fa" ? feature.descFa : feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
