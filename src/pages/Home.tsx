import { ArrowUpRight } from "lucide-react";
import { Hero } from "@components/sections/Hero";
import { FeaturedProjects } from "@components/sections/FeaturedProjects";
import { useLang } from "@context/useLang";
import { contactEmail } from "@data/socials";

export function Home() {
  const { lang } = useLang();

  return (
    <main>
      <Hero />
      <FeaturedProjects />
      <section className="home-close" aria-labelledby="home-close-title">
        <div className="home-close__inner">
          <div>
            <h2 id="home-close-title" className="display-heading">
              {lang === "fa" ? "ایده‌ای برای همکاری دارید؟" : "Have a project in mind?"}
            </h2>
            <p>
              {lang === "fa"
                ? "دربارهٔ مسئله، ایده یا پروژهٔ متن‌بازتان بنویسید."
                : "Tell me about the question, idea, or open-source project you have in mind."}
            </p>
          </div>
          <a className="atelier-button atelier-button--primary" href={`mailto:${contactEmail}?subject=Project%20inquiry`}>
            {lang === "fa" ? "ایمیل بزنید" : "Write an email"}
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
