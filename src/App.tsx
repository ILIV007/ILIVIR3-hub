import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "@components/layout/Navbar";
import { Footer } from "@components/layout/Footer";
import { ScrollProgress } from "@components/layout/ScrollProgress";
import { Home } from "@pages/Home";
import { ErrorBoundary } from "@components/ErrorBoundary";
import { Seo } from "@components/Seo";
import { useLang } from "@context/useLang";
import { getProjectBySlug } from "@data/projects";
import { decodeProjectSlug, normalizeRoutePath } from "./utils/routeMetadata";
import { getProjectRouteMetadata } from "./utils/projectSeo";

const Projects = lazy(() => import("@pages/Projects").then((module) => ({ default: module.Projects })));
const ProjectDetails = lazy(() =>
  import("@pages/ProjectDetails").then((module) => ({ default: module.ProjectDetails })),
);
const Services = lazy(() => import("@pages/Services").then((module) => ({ default: module.Services })));
const About = lazy(() => import("@pages/About").then((module) => ({ default: module.About })));
const Contact = lazy(() => import("@pages/Contact").then((module) => ({ default: module.Contact })));
const NotFound = lazy(() => import("@pages/NotFound").then((module) => ({ default: module.NotFound })));

const routeMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Software projects & digital resources",
    description:
      "A portfolio by ILIV007 featuring selected work from 18 projects linked to checked public repositories, five Sity site entries, and Eggino listed by name only pending verification.",
  },
  "/projects": {
    title: "Projects",
    description:
      "Explore 18 projects linked to checked public repositories and five Sity site entries. Eggino is listed by name only while its source awaits verification.",
  },
  "/services": {
    title: "Ways to collaborate",
    description:
      "Explore collaboration areas reflected in ILIV007's public software, automation, AI, browser-tool, and research projects.",
  },
  "/about": {
    title: "About ILIVIR3",
    description:
      "Learn about ILIVIR3, the portfolio of ILIV007, and the public sources behind its project listings.",
  },
  "/contact": {
    title: "Contact",
    description:
      "Contact ILIVIR3 about a collaboration idea, a public project, or a professional connection.",
  },
  "/404": {
    title: "Page not found",
    description: "The requested ILIVIR3 page could not be found.",
  },
};

function CurrentRouteSeo() {
  const location = useLocation();
  const { lang } = useLang();
  const detailMatch = location.pathname.match(/^\/project\/([^/]+)\/?$/);
  const slug = detailMatch ? decodeProjectSlug(detailMatch[1]) : undefined;
  const project = slug ? getProjectBySlug(slug) : undefined;
  const meta = project
    ? getProjectRouteMetadata(project, lang)
    : detailMatch
      ? routeMeta["/404"]
      : (routeMeta[normalizeRoutePath(location.pathname)] ?? routeMeta["/404"]);

  return (
    <Seo title={meta.title} description={meta.description} path={normalizeRoutePath(location.pathname)} />
  );
}

function PageFallback() {
  const { lang } = useLang();
  return (
    <div className="page-fallback" role="status" aria-live="polite">
      {lang === "fa" ? "در حال بارگذاری صفحه…" : "Loading page…"}
    </div>
  );
}

function LazyPage({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary fallback={<PageFallback />}>
      <Suspense fallback={<PageFallback />}>{children}</Suspense>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <CurrentRouteSeo />
      <ScrollProgress />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/projects"
          element={
            <LazyPage>
              <Projects />
            </LazyPage>
          }
        />
        <Route
          path="/project/:slug"
          element={
            <LazyPage>
              <ProjectDetails />
            </LazyPage>
          }
        />
        <Route
          path="/services"
          element={
            <LazyPage>
              <Services />
            </LazyPage>
          }
        />
        <Route
          path="/about"
          element={
            <LazyPage>
              <About />
            </LazyPage>
          }
        />
        <Route
          path="/contact"
          element={
            <LazyPage>
              <Contact />
            </LazyPage>
          }
        />
        <Route
          path="/404"
          element={
            <LazyPage>
              <NotFound />
            </LazyPage>
          }
        />
        <Route
          path="*"
          element={
            <LazyPage>
              <NotFound />
            </LazyPage>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}
