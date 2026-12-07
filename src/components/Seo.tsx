import { useEffect } from "react";
import { useLang } from "@context/useLang";

interface SeoProps {
  title?: string;
  description?: string;
  path?: string;
}

const BASE_URL = "https://ilivir3.pages.dev";
const SITE_NAME = "ILIVIR3";
const DEFAULT_TITLE = "Software projects & digital resources";
const DEFAULT_DESCRIPTION =
  "A portfolio by ILIV007 featuring 18 projects linked to checked public repositories, five Sity site entries, and Eggino listed by name only while source verification is pending.";

function updateMeta(name: string, content: string, attr: "name" | "property" = "name") {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function updateCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = href;
}

function updateOgUrl(href: string) {
  updateMeta("og:url", href, "property");
  updateMeta("twitter:url", href);
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: BASE_URL,
  description: DEFAULT_DESCRIPTION,
  inLanguage: ["en", "fa"],
  author: {
    "@type": "Person",
    name: "ILIV007",
    url: "https://github.com/ILIV007",
  },
};

function injectJsonLd() {
  const id = "ld-json-website";
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLd);
}

export function Seo({ title, description, path = "" }: SeoProps) {
  const { lang } = useLang();

  useEffect(() => {
    injectJsonLd();
  }, []);

  useEffect(() => {
    const fullTitle = `${title || DEFAULT_TITLE} — ${SITE_NAME}`;
    document.title = fullTitle;
    const desc = description || DEFAULT_DESCRIPTION;
    updateMeta("description", desc);
    updateMeta("og:title", fullTitle, "property");
    updateMeta("og:description", desc, "property");
    updateMeta("og:locale", lang === "fa" ? "fa_IR" : "en_US", "property");
    updateMeta("twitter:title", fullTitle);
    updateMeta("twitter:description", desc);

    const url = `${BASE_URL}${path}`;
    updateCanonical(url);
    updateOgUrl(url);
  }, [title, description, path, lang]);

  return null;
}
