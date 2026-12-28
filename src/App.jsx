import { useEffect, useRef } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Pathways from "./components/Pathways";
import Consultation from "./components/Consultation";
import Results from "./components/Results";
import Scholarships from "./components/Scholarships";
import Stories from "./components/Stories";
import Journey from "./components/Journey";
import Resources from "./components/Resources";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Guide from "./components/Guide";
import { guides } from "./guides";

export default function App({ slug = "", year }) {
  const guide = guides.find((page) => page.slug === slug);
  const mainRef = useRef(null);
  useEffect(() => {
    const items = mainRef.current.querySelectorAll(".reveal");
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            delete entry.target.dataset.pending;
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 },
    );
    for (const item of items) {
      if (item.getBoundingClientRect().top >= window.innerHeight) {
        item.dataset.pending = "";
        observer.observe(item);
      }
    }
    return () => {
      observer.disconnect();
      items.forEach((item) => delete item.dataset.pending);
    };
  }, []);
  return (
    <>
      <Header />
      <main id="main" ref={mainRef}>
        {guide ? (
          <Guide guide={guide} />
        ) : (
          <>
            <Hero />
            <About />
            <Services />
            <Pathways />
            <Consultation />
            <Results />
            <Scholarships />
            <Stories />
            <Journey />
            <Resources />
            <FAQ />
            <Contact />
          </>
        )}
      </main>
      <Footer year={year} isGuide={Boolean(guide)} />
    </>
  );
}
