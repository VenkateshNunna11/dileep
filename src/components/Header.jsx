import { Link, useLocation } from "react-router";
import ThemeToggle from "./ThemeToggle";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronRight, Menu, X } from "lucide-react";
import { hrefFor, navLinks } from "../pages";
import Logo from "./Logo";

export default function Header({ active }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location]);
  const header = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    function dismiss(event) {
      if (!header.current.contains(event.target)) close();
    }
    function escape(event) {
      if (event.key === "Escape") {
        close();
        toggle.current.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 1024px)");
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", close);
    };
  }, [open]);
  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-surface focus:p-3"
        href="#main"
      >
        Skip to content
      </a>
      <header
        ref={header}
        className="sticky top-0 z-50 border-b border-ink/[.07] bg-surface"
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-2 lg:h-[84px] lg:max-xl:px-7">
          <Logo />
          <nav
            id="site-nav"
            aria-label="Main navigation"
            className={`
 max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:max-h-[calc(100dvh-72px)] max-lg:overflow-auto max-lg:border-t max-lg:bg-surface max-lg:px-6 max-lg:pb-6 max-lg:shadow-xl
 lg:flex lg:items-center lg:gap-4 xl:gap-8 ${open ? "block max-lg:animate-menu" : "hidden"}`}
          >
            {navLinks.map(([slug, label]) => (
              <Link
                key={slug}
                to={hrefFor(slug)}
                aria-current={slug === active ? "page" : undefined}
                className="relative flex items-center justify-between py-3.5 text-[15px] lg:max-xl:text-sm font-semibold text-ink transition-colors hover:text-action aria-[current]:text-action max-lg:border-b max-lg:border-line lg:after:absolute lg:after:inset-x-0 lg:after:bottom-1 lg:after:h-0.5 lg:after:scale-x-0 lg:after:rounded-full lg:after:bg-action lg:after:transition-transform lg:hover:after:scale-x-100 lg:aria-[current]:after:scale-x-100"
              >
                {label}
                <ChevronRight className="size-4 lg:hidden" aria-hidden="true" />
              </Link>
            ))}
            <Link
              className="btn-primary mt-5 w-full sm:hidden"
              to={hrefFor("consultation")}
            >
              Book a consultation <ArrowUpRight className="size-4" />
            </Link>
          </nav>
          <div className="flex items-center gap-2 xl:gap-3">
            <ThemeToggle />
            <Link
              to={hrefFor("consultation")}
              className="btn-primary !min-h-12 !px-5 max-sm:!hidden lg:max-xl:!px-4 lg:!text-[14px] xl:!text-[15px]"
            >
              Book a consultation{" "}
              <ArrowUpRight className="size-[18px]" aria-hidden="true" />
            </Link>
            <button
              type="button"
              ref={toggle}
              onClick={() => setOpen(!open)}
              className="grid size-11 place-items-center rounded-full bg-soft text-ink lg:hidden"
              id="menu-button"
              aria-controls="site-nav"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="reading-progress absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-600 via-blue-400 to-gold-400"
        />
      </header>
    </>
  );
}
