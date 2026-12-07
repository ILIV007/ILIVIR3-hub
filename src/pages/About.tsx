import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "@context/useLang";

export function About() {
  const { lang } = useLang();

  return (
    <main className="page-shell about-page">
      <header className="page-intro">
        <h1 className="display-heading">{lang === "fa" ? "دربارهٔ ILIVIR3" : "About ILIVIR3"}</h1>
        <p className="about-page__lead">
          {lang === "fa"
            ? "ILIVIR3 نمونه‌کار ILIV007 است؛ مجموعه‌ای از پروژه‌های نرم‌افزاری و منابع دیجیتال عمومی."
            : "ILIVIR3 is the portfolio of ILIV007: a collection of publicly linked software projects and digital resources."}
        </p>
      </header>

      <section className="about-copy">
        <p>
          {lang === "fa"
            ? "فهرست شامل ۱۸ پروژه با پیوند به مخزن‌های عمومی بررسی‌شده و پنج مدخل Sity است که هرکدام به وب‌سایت زندهٔ خود پیوند دارند. Eggino فقط با نام نمایش داده می‌شود و تا زمان راستی‌آزمایی منبع، جزئیات یا پیوندی ندارد."
            : "The catalogue links 18 projects to public repositories checked for this portfolio and includes five Sity entries linked to their live sites. Eggino appears by name only, without details or links, while its source remains unverified."}
        </p>
        <p>
          {lang === "fa"
            ? "مسیر روشن است: آنچه از منبع عمومی پشتیبانی می‌شود ببینید، جزئیات را بررسی کنید و اگر ایده‌ای دارید، درباره‌اش گفت‌وگو کنیم."
            : "The aim is straightforward: explore what has a public source, check the details, and start a conversation if you have an idea to work through."}
        </p>
      </section>

      <div className="about-links">
        <Link to="/projects" className="atelier-button atelier-button--quiet">
          {lang === "fa" ? "مرور پروژه‌ها" : "Browse projects"}
          <ArrowUpRight aria-hidden="true" />
        </Link>
        <a
          className="atelier-button atelier-button--quiet"
          href="https://github.com/ILIV007"
          target="_blank"
          rel="noopener noreferrer"
        >
          {lang === "fa" ? "پروفایل گیت‌هاب" : "GitHub profile"}
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </main>
  );
}
