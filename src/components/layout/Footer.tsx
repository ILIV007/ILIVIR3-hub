import { Github, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { TelegramIcon } from "@components/ui/TelegramIcon";
import { useLang } from "@context/useLang";
import { socials } from "@data/socials";

const socialIcons = {
  github: Github,
  send: TelegramIcon,
  youtube: Youtube,
  instagram: Instagram,
};

const footerLinks = [
  { to: "/projects", en: "Projects", fa: "پروژه‌ها" },
  { to: "/services", en: "Services", fa: "خدمات" },
  { to: "/about", en: "About", fa: "درباره" },
  { to: "/contact", en: "Contact", fa: "تماس" },
];

export function Footer() {
  const { lang } = useLang();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" className="site-brand" aria-label={lang === "fa" ? "خانهٔ ILIVIR3" : "ILIVIR3 home"}>
            <span className="site-brand__mark" aria-hidden="true">I</span>
            <span>ILIVIR3</span>
          </Link>
          <p>{lang === "fa" ? "نمونه‌کارهای ILIV007" : "The portfolio of ILIV007"}</p>
        </div>

        <nav className="site-footer__links" aria-label={lang === "fa" ? "پیوندهای پایانی" : "Footer navigation"}>
          {footerLinks.map((link) => (
            <Link key={link.to} to={link.to}>{lang === "fa" ? link.fa : link.en}</Link>
          ))}
        </nav>

        <div className="site-footer__socials" aria-label={lang === "fa" ? "پیوندهای اجتماعی" : "Social links"}>
          {socials.map((social) => {
            const Icon = socialIcons[social.icon as keyof typeof socialIcons];
            return (
              <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`${social.name} — ${social.label}`}>
                <Icon aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>© {new Date().getFullYear()} ILIVIR3 · {lang === "fa" ? "ساخته‌شده توسط ILIV007" : "Made by ILIV007"}</p>
      </div>
    </footer>
  );
}
