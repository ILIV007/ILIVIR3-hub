import { useId } from "react";
import { useLang } from "@context/useLang";

export function AtelierPoster({ className = "" }: { className?: string }) {
  const { lang } = useLang();
  const titleId = useId();
  const descId = useId();

  return (
    <figure className={`atelier-poster ${className}`}>
      <svg viewBox="0 0 520 520" role="img" aria-labelledby={`${titleId} ${descId}`}>
        <title id={titleId}>{lang === "fa" ? "مجسمهٔ مداری ILIVIR3" : "ILIVIR3 orbital sculpture"}</title>
        <desc id={descId}>
          {lang === "fa"
            ? "فرمی هندسی و چندوجهی که حلقه‌های مداری ظریف و گره‌های کوچک فیروزه‌ای و بنفش آن را احاطه کرده‌اند."
            : "A geometric, faceted form surrounded by fine orbital rings and small teal and violet nodes."}
        </desc>
        <defs>
          <linearGradient id="atelier-facet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#83f3df" />
            <stop offset="0.52" stopColor="#397c91" />
            <stop offset="1" stopColor="#6850a2" />
          </linearGradient>
          <linearGradient id="atelier-side" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#293e64" />
            <stop offset="1" stopColor="#18233d" />
          </linearGradient>
        </defs>
        <circle cx="260" cy="260" r="188" fill="none" stroke="#8292b5" strokeOpacity="0.18" />
        <ellipse cx="260" cy="260" rx="222" ry="92" fill="none" stroke="#5eead4" strokeOpacity="0.45" strokeWidth="1.2" transform="rotate(-28 260 260)" />
        <ellipse cx="260" cy="260" rx="210" ry="76" fill="none" stroke="#a78bfa" strokeOpacity="0.42" strokeWidth="1.2" transform="rotate(36 260 260)" />
        <ellipse cx="260" cy="260" rx="180" ry="58" fill="none" stroke="#d7e3f3" strokeOpacity="0.2" strokeWidth="1" transform="rotate(78 260 260)" />
        <path d="M260 122 365 183 352 313 260 386 168 313 155 183Z" fill="url(#atelier-side)" stroke="#b7c7dd" strokeOpacity="0.45" strokeWidth="1.4" />
        <path d="M260 122 365 183 260 237 155 183Z" fill="url(#atelier-facet)" fillOpacity="0.78" />
        <path d="M155 183 260 237 260 386 168 313Z" fill="#2e7180" fillOpacity="0.72" />
        <path d="M365 183 260 237 260 386 352 313Z" fill="#66508f" fillOpacity="0.72" />
        <path d="M260 122V386M155 183 260 237 365 183M168 313 260 237 352 313" fill="none" stroke="#e2f4f5" strokeOpacity="0.45" strokeWidth="1.1" />
        <circle cx="102" cy="173" r="5" fill="#5eead4" />
        <circle cx="408" cy="328" r="5" fill="#a78bfa" />
        <circle cx="316" cy="74" r="3.5" fill="#d7e3f3" />
      </svg>
    </figure>
  );
}
