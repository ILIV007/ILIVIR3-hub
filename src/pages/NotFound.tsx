import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "@context/useLang";

export function NotFound() {
  const { lang, dir } = useLang();
  const arrow = dir === "rtl" ? <ArrowRight aria-hidden="true" /> : <ArrowLeft aria-hidden="true" />;

  return (
    <main className="page-shell not-found-page">
      <div className="page-intro">
        <h1 className="display-heading">404</h1>
        <p>
          {lang === "fa"
            ? "این صفحه پیدا نشد. می‌توانید از صفحهٔ پروژه‌ها شروع کنید."
            : "This page could not be found. You can start again from the projects archive."}
        </p>
      </div>
      <Link className="atelier-button atelier-button--quiet" to="/projects">
        {arrow}
        {lang === "fa" ? "رفتن به پروژه‌ها" : "Browse projects"}
      </Link>
    </main>
  );
}
