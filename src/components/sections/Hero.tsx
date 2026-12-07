import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "@context/useLang";
import { useInView, usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";
import { ErrorBoundary } from "@components/ErrorBoundary";
import { AtelierPoster } from "@components/sections/AtelierPoster";
import { contactEmail, contactEmailDisplay } from "@data/socials";

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

const HeroScene = lazy(() =>
  import("@components/three/HeroScene").then((module) => ({ default: module.HeroScene })),
);
const HERO_SCENE_VIEW_OPTIONS: IntersectionObserverInit = { rootMargin: "80px" };

export function Hero() {
  const { lang, dir } = useLang();
  const prefersReducedMotion = usePrefersReducedMotion();
  const artRef = useRef<HTMLDivElement>(null);
  const isNearViewport = useInView(artRef, HERO_SCENE_VIEW_OPTIONS);
  const [isDesktop, setIsDesktop] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isNearViewport || !isDesktop || prefersReducedMotion || sceneFailed) return;
    const idleWindow = window as IdleWindow;
    let fallbackTimer: number | undefined;
    let idleHandle: number | undefined;
    if (idleWindow.requestIdleCallback) {
      idleHandle = idleWindow.requestIdleCallback(() => setSceneReady(true), { timeout: 1800 });
    } else {
      fallbackTimer = window.setTimeout(() => setSceneReady(true), 300);
    }
    return () => {
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle);
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
    };
  }, [isNearViewport, isDesktop, prefersReducedMotion, sceneFailed]);

  const canRenderScene = sceneReady && isDesktop && !prefersReducedMotion && !sceneFailed;
  const projectArrow = dir === "rtl" ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />;

  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero__inner">
        <div className="home-hero__copy">
          <h1 id="home-title" className="display-heading home-hero__title">
            {lang === "fa"
              ? "نرم‌افزار مستقل، به شکل تجربه‌های ملموس."
              : "Independent software, made tangible."}
          </h1>
          <p className="home-hero__description">
            {lang === "fa" ? (
              <>
                گزیده‌ای از پروژه‌های <bdi dir="ltr">ILIV007</bdi>، با پیوند به منابع عمومی هرجا که در دسترس
                باشد.
              </>
            ) : (
              "A curated portfolio by ILIV007, featuring selected projects with links to public sources where available."
            )}
          </p>
          <div className="home-hero__actions">
            <a
              className="atelier-button atelier-button--primary"
              href={`mailto:${contactEmail}?subject=Project%20inquiry`}
            >
              {lang === "fa" ? "شروع گفت‌وگو" : "Start a conversation"}
              <ArrowUpRight aria-hidden="true" />
            </a>
            <Link className="atelier-button atelier-button--quiet" to="/projects">
              {lang === "fa" ? "دیدن پروژه‌ها" : "Explore the work"}
              {projectArrow}
            </Link>
          </div>
          <p className="home-hero__note">
            {lang === "fa" ? "برای همکاری و پرسش‌ها" : "For collaborations and enquiries"}
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${contactEmail}`} dir="ltr">
              {contactEmailDisplay}
            </a>
          </p>
        </div>

        <div className="home-hero__art" ref={artRef}>
          <AtelierPoster />
          {canRenderScene && (
            <div className="home-hero__canvas" aria-hidden="true">
              <ErrorBoundary fallback={null}>
                <Suspense fallback={null}>
                  <HeroScene onFailure={() => setSceneFailed(true)} isVisible={isNearViewport} />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}
          <p className="home-hero__art-caption">
            {lang === "fa" ? "اثر هندسی اختصاصی برای ILIVIR3" : "Original geometric artwork for ILIVIR3"}
          </p>
        </div>
      </div>
    </section>
  );
}
