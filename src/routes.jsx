import { Link, useOutletContext } from "react-router";
import App from "./App";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Pathways from "./components/Pathways";
import Consultation from "./components/Consultation";
import GuideDirectory from "./components/GuideDirectory";
import PageIntro from "./components/PageIntro";
import ProfileReview from "./components/ProfileReview";
import Stories from "./components/Stories";
import Journey from "./components/Journey";
import Resources from "./components/Resources";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import StudyPlan from "./components/StudyPlan";
import Guide from "./components/Guide";
import Scholarships from "./components/Scholarships";
import { home, pagesBySlug, studyGuides } from "./pages";

function HomePage() {
  return (
    <>
      <Hero />
      <StudyPlan slug="" />
      <Contact />
    </>
  );
}

function StandardPage({ children, action }) {
  const page = useOutletContext();
  return (
    <>
      <PageIntro page={page}>{action}</PageIntro>
      {children}
      <StudyPlan slug={page.slug} />
      <Contact />
    </>
  );
}

function ConsultationPage() {
  const page = useOutletContext();
  return (
    <>
      <PageIntro page={page} />
      <ProfileReview />
      <Consultation />
      <StudyPlan slug={page.slug} />
    </>
  );
}

const guideSections = {
  "scholarships-in-germany": <Scholarships />,
};

function GuidePage() {
  const guide = useOutletContext();
  return (
    <>
      <PageIntro page={guide} />
      <Guide guide={guide}>{guideSections[guide.slug]}</Guide>
      <Contact />
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="wrap py-24">
      <h1 className="section-title">Page not found</h1>
      <Link className="btn-primary mt-8" to="/">
        Return home
      </Link>
    </section>
  );
}

function pageRoute(path, element, active = path) {
  return { path, element, handle: { page: pagesBySlug[path], active } };
}

export const pageRoutes = [
  { index: true, Component: HomePage, handle: { page: home, active: "" } },
  pageRoute(
    "about",
    <StandardPage>
      <About />
      <Journey />
    </StandardPage>,
  ),
  pageRoute(
    "services",
    <StandardPage
      action={
        <Link className="btn-primary mt-7" to="/consultation/">
          Request a profile review
        </Link>
      }
    >
      <Services />
      <Resources />
    </StandardPage>,
  ),
  pageRoute(
    "study-pathways",
    <StandardPage>
      <Pathways />
    </StandardPage>,
    "guides",
  ),
  pageRoute(
    "guides",
    <StandardPage>
      <GuideDirectory />
    </StandardPage>,
  ),
  pageRoute(
    "faq",
    <StandardPage>
      <FAQ />
    </StandardPage>,
  ),
  pageRoute("consultation", <ConsultationPage />),
  pageRoute("success-stories", <Stories />),
  ...studyGuides.map((guide) => pageRoute(guide.slug, <GuidePage />, "guides")),
];

const notFound = {
  path: "*",
  Component: NotFoundPage,
  handle: {
    page: {
      slug: "*",
      title: "Page not found",
      description: "The requested page could not be found.",
      noindex: true,
    },
  },
};

export function createRoutes(year) {
  // Keep explicit index.html links to the pre-rendered files working too.
  const aliases = pageRoutes.map(({ index, path, ...route }) => ({
    ...route,
    path: index ? "index.html" : path + "/index.html",
  }));
  return [
    {
      path: "/",
      element: <App year={year} />,
      children: [...pageRoutes, ...aliases, notFound],
    },
  ];
}
