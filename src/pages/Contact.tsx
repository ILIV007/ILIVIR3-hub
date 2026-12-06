import { ArrowUpRight, Github, Instagram, Mail, Youtube } from "lucide-react";
import { TelegramIcon } from "@components/ui/TelegramIcon";
import { useLang } from "@context/useLang";
import { contactEmail, contactEmailDisplay, socials } from "@data/socials";

const socialIcons = {
  github: Github,
  send: TelegramIcon,
  youtube: Youtube,
  instagram: Instagram,
};

export function Contact() {
  const { lang } = useLang();

  return (
    <main className="page-shell contact-page">
      <header className="page-intro">
        <h1 className="display-heading">{lang === "fa" ? "بیایید گفت‌وگو کنیم." : "Let’s talk."}</h1>
        <p>
          {lang === "fa"
            ? "برای ایدهٔ همکاری، پرسش دربارهٔ پروژه‌ها یا ارتباط حرفه‌ای پیام بفرستید."
            : "For a collaboration idea, a question about the work, or a professional connection, send a note."}
        </p>
      </header>

      <section className="contact-primary" aria-labelledby="contact-email-title">
        <div>
          <p className="contact-primary__label">{lang === "fa" ? "ایمیل" : "Email"}</p>
          <h2 id="contact-email-title" className="display-heading">
            <a href={`mailto:${contactEmail}?subject=Project%20inquiry`} dir="ltr">{contactEmailDisplay}</a>
          </h2>
          <p>{lang === "fa" ? "راه مستقیم برای شروع گفت‌وگو." : "The direct way to start a conversation."}</p>
        </div>
        <a className="contact-primary__action" href={`mailto:${contactEmail}?subject=Project%20inquiry`} aria-label={lang === "fa" ? "ارسال ایمیل" : "Send an email"}>
          <Mail aria-hidden="true" />
          <span>{lang === "fa" ? "نوشتن ایمیل" : "Compose email"}</span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      </section>

      <section className="contact-socials" aria-labelledby="contact-social-title">
        <h2 id="contact-social-title" className="display-heading">{lang === "fa" ? "در جاهای دیگر" : "Elsewhere"}</h2>
        <ul>
          {socials.map((social) => {
            const Icon = socialIcons[social.icon as keyof typeof socialIcons];
            return (
              <li key={social.name}>
                <a href={social.url} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" />
                  <span className="contact-socials__name">{social.name}</span>
                  <span className="contact-socials__label">{social.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
