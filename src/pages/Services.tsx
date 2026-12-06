import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "@context/useLang";

export function Services() {
  const { lang } = useLang();
  const areas = lang === "fa"
    ? [
        {
          title: "ابزارهای هوشمند در تلگرام",
          text: "IVAI Bot یک دستیار هوش مصنوعی تلگرام است؛ مخزن عمومی پروژه، جریان‌های کاری موردنظر آن را مستند می‌کند.",
          link: "/project/ivai-bot",
          linkText: "IVAI Bot",
        },
        {
          title: "ابزارهای مرورگر",
          text: "README عمومی Void Ads، مسدودسازی تبلیغات، رد درخواست‌های رضایت و هویت‌های مرور جداگانه را شرح می‌دهد.",
          link: "/project/void-ads",
          linkText: "Void Ads",
        },
        {
          title: "منابع مهارت‌های ایجنت",
          text: "Prime Agent مجموعه‌ای گزینش‌شده از مهارت‌های ایجنت را در یک سایت عمومی، همراه با مانیفست ماشین‌خوان، ارائه می‌کند.",
          link: "/project/prime-agent",
          linkText: "Prime Agent",
        },
      ]
    : [
        {
          title: "AI tools for Telegram",
          text: "IVAI Bot is a Telegram AI assistant; its public repository documents the project's intended workflows.",
          link: "/project/ivai-bot",
          linkText: "IVAI Bot",
        },
        {
          title: "Browser tools",
          text: "The public Void Ads README describes ad blocking, consent-prompt rejection, and separate browsing identities.",
          link: "/project/void-ads",
          linkText: "Void Ads",
        },
        {
          title: "Agent skill resources",
          text: "Prime Agent presents a curated agent-skill collection on a public site, alongside a machine-readable manifest.",
          link: "/project/prime-agent",
          linkText: "Prime Agent",
        },
      ];

  return (
    <main className="page-shell services-page">
      <header className="page-intro">
        <h1 className="display-heading">{lang === "fa" ? "راه‌های همکاری" : "Ways to collaborate"}</h1>
        <p>
          {lang === "fa"
            ? "این حوزه‌ها از پروژه‌های عمومی ILIVIR3 الهام گرفته‌اند؛ هر گفت‌وگو از مسئلهٔ واقعی شما شروع می‌شود."
            : "These areas reflect ILIVIR3’s public projects. Every conversation starts with the problem you are trying to solve."}
        </p>
      </header>

      <section className="services-list" aria-label={lang === "fa" ? "حوزه‌های همکاری" : "Collaboration areas"}>
        {areas.map((area) => (
          <article className="service-row" key={area.title}>
            <div>
              <h2 className="display-heading">{area.title}</h2>
              <p>{area.text}</p>
            </div>
            <Link to={area.link} className="text-link">
              {lang === "fa" ? "نمونهٔ مرتبط" : "Related project"}: {area.linkText}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </article>
        ))}
      </section>

      <section className="page-cta">
        <div>
          <h2 className="display-heading">{lang === "fa" ? "بیایید دربارهٔ مسئله صحبت کنیم." : "Let’s start with the problem."}</h2>
          <p>{lang === "fa" ? "برای پیشنهاد همکاری یا پرسش، صفحهٔ تماس در دسترس است." : "For a collaboration idea or a question, the contact page is the next step."}</p>
        </div>
        <Link to="/contact" className="atelier-button atelier-button--primary">
          {lang === "fa" ? "صفحهٔ تماس" : "Get in touch"}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
