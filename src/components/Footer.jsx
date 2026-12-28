import { guides } from "../guides";
import Logo from "./Logo";
import { ArrowUp, MessageCircle } from "lucide-react";

function FooterLinks({ title, children }) {
  return (
    <div className="flex flex-col items-start gap-[11px] text-[13px] [&_a]:transition-colors [&_a]:duration-200 [&_a:hover]:text-gold-400">
      <h3 className="mb-[7px] font-display font-extrabold uppercase tracking-[.12em] text-white">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function Footer({ year, isGuide }) {
  return (
    <>
      <footer className="bg-brand-950 pb-7 pt-20 text-white/65">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_.7fr_1fr_1fr] lg:px-8">
          <div>
            <Logo footer />
            <p className="mt-6 max-w-sm text-sm leading-7">
              Honest, student-focused consultation for higher education and
              student life in Germany.
            </p>
            <p className="mt-5 text-xs font-bold uppercase tracking-[.16em] text-gold-400">
              Guide · Support · Success
            </p>
          </div>
          <FooterLinks title="Explore">
            <a href={import.meta.env.BASE_URL + "#about"}>About us</a>
            <a href={import.meta.env.BASE_URL + "#services"}>Services</a>
            <a href={import.meta.env.BASE_URL + "#consultation"}>
              Consultation
            </a>
            <a href={import.meta.env.BASE_URL + "#results"}>Student admits</a>
          </FooterLinks>
          <FooterLinks title="Contact">
            <a
              href="tel:+4915510866832"
              target="_blank"
              rel="noopener noreferrer"
            >
              Germany: +49 155 10866832
            </a>
            <a
              href="https://wa.me/916305452339"
              target="_blank"
              rel="noopener noreferrer"
            >
              India: +91 63054 52339
            </a>
            <a href="mailto:infoeurostepgermany@gmail.com">
              infoeurostepgermany@gmail.com
            </a>
          </FooterLinks>
          <FooterLinks title="Connect">
            <a
              href="https://www.instagram.com/euro_step_germany"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a href={import.meta.env.BASE_URL + "#stories"}>Student stories</a>
            <a href={import.meta.env.BASE_URL + "#faq"}>FAQs</a>
          </FooterLinks>
        </div>
        <nav
          aria-label="Student guides"
          className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <h2 className="mb-4 font-display text-[13px] font-extrabold uppercase tracking-[.12em] text-white">
            Student guides
          </h2>
          <ul className="grid gap-x-6 gap-y-3 text-[13px] sm:grid-cols-2 lg:grid-cols-3">
            {guides.map(({ slug, label }) => (
              <li key={slug}>
                <a
                  className="hover:text-gold-400"
                  href={import.meta.env.BASE_URL + slug + "/"}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 px-4 pt-7 text-xs sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} EuroStep Germany. All rights reserved.</p>
          <a
            className="inline-flex items-center gap-2 transition hover:text-gold-400"
            href="#top"
          >
            Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </footer>

      <a
        className={`${isGuide ? "hidden xl:inline-flex" : "inline-flex"} fixed bottom-4 right-4 z-40 h-14 items-center gap-3 rounded-full border-4 border-white bg-[#1eaa59] px-4 text-sm font-bold text-white shadow-2xl transition hover:-translate-y-1 hover:bg-[#178d49] sm:bottom-6 sm:right-6`}
        href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20would%20like%20guidance%20for%20studying%20in%20Germany."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with EuroStep Germany on WhatsApp"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-lg text-[#1eaa59]">
          <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <b className="hidden sm:block">WhatsApp us</b>
      </a>
    </>
  );
}
