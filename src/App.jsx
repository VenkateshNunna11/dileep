import { useEffect, useRef } from "react";
import {
  Outlet,
  ScrollRestoration,
  useMatches,
  useNavigationType,
} from "react-router";
import usePageMotion from "./usePageMotion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageHead from "./components/PageHead";

export default function App({ year }) {
  const { page, active } = useMatches().at(-1).handle;
  const navigation = useNavigationType();
  const mainRef = useRef(null);
  usePageMotion(mainRef, page.slug);

  useEffect(() => {
    if (navigation === "PUSH") mainRef.current.focus({ preventScroll: true });
  }, [page.slug, navigation]);

  return (
    <>
      <PageHead page={page} />
      <div id="top" />
      <Header active={active} />
      <main
        key={page.slug}
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className="outline-none"
      >
        <Outlet context={page} />
      </main>
      <Footer year={year} />
      <ScrollRestoration />
    </>
  );
}
