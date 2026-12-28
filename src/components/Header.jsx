import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import {
  ArrowUpRight,
  Award,
  CalendarCheck,
  ChevronRight,
  CircleHelp,
  Menu,
  MessageCircle,
  MessageSquareHeart,
  Sparkles,
  Users,
} from "lucide-react";

const links = [
  {
    href: "#about",
    Icon: Users,
    label: "About",
    theme: "[--accent:#2563eb] [--tint:#eef4ff]",
  },
  {
    href: "#services",
    Icon: Sparkles,
    label: "Services",
    theme: "[--accent:#f05c49] [--tint:#fff0ed]",
  },
  {
    href: "#consultation",
    Icon: CalendarCheck,
    label: "Consultation",
    theme: "[--accent:#7c3aed] [--tint:#f3edff]",
  },
  {
    href: "#results",
    Icon: Award,
    label: "Student admits",
    theme: "[--accent:#bd8015] [--tint:#fff7df]",
  },
  {
    href: "#stories",
    Icon: MessageSquareHeart,
    label: "Stories",
    theme: "[--accent:#0d9488] [--tint:#e7f8f4]",
  },
  {
    href: "#faq",
    Icon: CircleHelp,
    label: "FAQs",
    theme: "[--accent:#0891b2] [--tint:#e7f9fd]",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const buttonRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    function handleOutsideClick(event) {
      if (
        !navRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      )
        setOpen(false);
    }
    function handleKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 1024px)");
    function closeMenu() {
      setOpen(false);
    }
    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", closeMenu);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", closeMenu);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-brand-900"
      >
        Skip to content
      </a>

      <div className="bg-brand-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-[11px] sm:px-6 sm:text-xs lg:px-8">
          <p className="font-medium text-white/75">
            Guidance for Bachelor’s, Master’s and foundation pathways in Germany
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <a
              className="transition hover:text-gold-400"
              href="tel:+4915510866832"
              target="_blank"
              rel="noopener noreferrer"
            >
              Germany: +49 155 10866832
            </a>
            <a
              className="transition hover:text-gold-400"
              href="https://wa.me/916305452339"
              target="_blank"
              rel="noopener noreferrer"
            >
              India: +91 63054 52339
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="relative mx-auto flex h-[76px] max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8">
          <Logo />
          <nav
            id="site-nav"
            ref={navRef}
            className={`
              absolute z-[60] origin-top-right max-lg:inset-x-4 max-lg:top-[84px]
              max-lg:max-h-[calc(100vh-110px)] max-lg:flex-col max-lg:gap-[7px] max-lg:overflow-y-auto
              max-lg:rounded-3xl max-lg:border max-lg:border-white/80 max-lg:bg-[#f9fbff]/[.97]
              max-lg:bg-menu max-lg:p-3.5
              max-lg:shadow-[0_28px_70px_rgba(7,29,65,.22),0_4px_12px_rgba(7,29,65,.08)]
              max-lg:backdrop-blur-[18px]
              lg:left-1/2 lg:flex lg:-translate-x-1/2 lg:items-center lg:gap-7
              ${open ? "flex max-lg:animate-menu" : "hidden"}
            `}
            aria-label="Main navigation"
          >
            <div className="px-2 pb-2.5 pt-2 lg:hidden">
              <span className="block font-display text-[17px] font-extrabold text-brand-900">
                Explore EuroStep
              </span>
              <small className="mt-[3px] block text-[11px] text-slate-500">
                Your Germany journey, all in one place
              </small>
            </div>
            {links.map(({ href, Icon, label, theme }) => (
              <a
                key={href}
                className={`
                  relative font-bold transition duration-200 hover:text-brand-900 max-lg:grid
                  max-lg:min-h-[58px] max-lg:grid-cols-[42px_1fr_18px] max-lg:items-center max-lg:gap-3
                  max-lg:rounded-[15px] max-lg:border max-lg:border-[#dbe5f3]/[.85] max-lg:bg-white/[.82]
                  max-lg:py-2 max-lg:pl-[9px] max-lg:pr-3 max-lg:text-[14px] max-lg:text-[#183152]
                  max-lg:shadow-[0_5px_16px_rgba(7,29,65,.035)]
                  max-lg:[&:is(:hover,:focus-visible)]:translate-x-[3px]
                  max-lg:[&:is(:hover,:focus-visible)]:border-[color-mix(in_srgb,var(--accent)_34%,white)]
                  max-lg:[&:is(:hover,:focus-visible)]:bg-[var(--tint)]
                  lg:text-[13px] lg:text-slate-600 lg:after:absolute lg:after:-bottom-2 lg:after:left-0
                  lg:after:right-full lg:after:h-0.5 lg:after:bg-gold-500 lg:after:transition-[right]
                  lg:after:duration-200 lg:hover:after:right-0
                  ${theme}
                `}
                href={import.meta.env.BASE_URL + href}
                onClick={() => setOpen(false)}
              >
                <span className="grid size-[42px] place-items-center rounded-xl bg-[var(--tint)] text-[var(--accent)] lg:hidden">
                  <Icon className="size-5 stroke-[2.2]" aria-hidden="true" />
                </span>
                <span>{label}</span>
                <ChevronRight
                  className="size-[17px] text-[var(--accent)] lg:hidden"
                  aria-hidden="true"
                />
              </a>
            ))}
            <a
              onClick={() => setOpen(false)}
              className="mt-[5px] grid grid-cols-[42px_1fr_18px] items-center gap-3 rounded-2xl bg-gradient-to-br from-[#168c4a] to-[#20b963] p-3 text-white shadow-[0_13px_28px_rgba(30,170,89,.24)] lg:hidden [&_svg]:size-[19px]"
              href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20would%20like%20a%20free%20profile%20evaluation."
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="grid size-[42px] place-items-center rounded-xl bg-white/[.16]">
                <MessageCircle aria-hidden="true" />
              </span>
              <span>
                <strong className="block font-display text-[13px] font-extrabold">
                  Free profile evaluation
                </strong>
                <small className="mt-0.5 block text-[10px] text-white/[.72]">
                  Chat with our Germany team
                </small>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </nav>
          <a
            className="hidden rounded-xl bg-[#1eaa59] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-green-600/15 transition hover:-translate-y-0.5 hover:bg-[#178d49] xl:inline-flex"
            href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20would%20like%20a%20free%20profile%20evaluation."
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
            Talk to Germany team
          </a>
          <button
            id="menu-button"
            ref={buttonRef}
            onClick={() => setOpen((value) => !value)}
            className="grid size-11 place-items-center rounded-xl border border-slate-200 text-brand-900 transition duration-200 aria-expanded:rotate-3 aria-expanded:border-transparent aria-expanded:bg-gradient-to-br aria-expanded:from-accent-blue aria-expanded:to-accent-violet aria-expanded:text-white aria-expanded:shadow-[0_10px_24px_rgba(37,99,235,.24)] lg:hidden"
            type="button"
            aria-controls="site-nav"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>
    </>
  );
}
