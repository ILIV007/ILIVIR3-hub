import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLang } from "@context/useLang";

const navLinks = [
  { to: "/", label: "Home", labelFa: "خانه" },
  { to: "/projects", label: "Projects", labelFa: "پروژه‌ها" },
  { to: "/services", label: "Services", labelFa: "خدمات" },
  { to: "/about", label: "About", labelFa: "درباره" },
  { to: "/contact", label: "Contact", labelFa: "تماس" },
];

const MOBILE_MENU_ID = "primary-navigation-mobile";

export function Navbar() {
  const { lang, toggleLang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  const isActive = (to: string) =>
    location.pathname === to || (to === "/projects" && location.pathname.startsWith("/project/"));
  const linkLabel = (link: (typeof navLinks)[number]) => lang === "fa" ? link.labelFa : link.label;

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label={lang === "fa" ? "پیمایش اصلی" : "Primary navigation"}>
        <div className="site-nav__inner">
          <Link to="/" className="site-brand" aria-label={lang === "fa" ? "خانهٔ ILIVIR3" : "ILIVIR3 home"}>
            <span className="site-brand__mark" aria-hidden="true">I</span>
            <span>ILIVIR3</span>
          </Link>

          <div className="site-nav__links">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} aria-current={isActive(link.to) ? "page" : undefined} className={`site-nav__link${isActive(link.to) ? " is-active" : ""}`}>
                {linkLabel(link)}
              </Link>
            ))}
          </div>

          <div className="site-nav__actions">
            <button className="site-nav__language" type="button" onClick={toggleLang} aria-label={lang === "en" ? "Switch to Persian" : "Switch to English"}>
              <Globe aria-hidden="true" />
              <span>{lang === "en" ? "FA" : "EN"}</span>
            </button>
            <Link to="/contact" className="site-nav__cta">
              {lang === "fa" ? "همکاری" : "Collaborate"}
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <button
              ref={menuButtonRef}
              className="site-nav__menu-toggle"
              type="button"
              aria-label={menuOpen ? (lang === "fa" ? "بستن منو" : "Close menu") : (lang === "fa" ? "بازکردن منو" : "Open menu")}
              aria-expanded={menuOpen}
              aria-controls={MOBILE_MENU_ID}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div id={MOBILE_MENU_ID} className="site-nav__mobile-menu" hidden={!menuOpen}>
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} aria-current={isActive(link.to) ? "page" : undefined} className={`site-nav__mobile-link${isActive(link.to) ? " is-active" : ""}`}>
              {linkLabel(link)}
            </Link>
          ))}
          <Link to="/contact" className="site-nav__mobile-cta">
            {lang === "fa" ? "شروع گفت‌وگو" : "Start a conversation"}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
