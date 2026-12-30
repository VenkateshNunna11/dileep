import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Landmark,
  MapPin,
  MessagesSquare,
  Route,
} from "lucide-react";
import ResponsiveImage from "./ResponsiveImage";
import { hrefFor } from "../pages";

const benefits = [
  [
    Landmark,
    "Public universities",
    "Our first preference",
    "german-public-universities",
  ],
  [
    GraduationCap,
    "Personalized guidance",
    "Based on your profile",
    "consultation",
  ],
  [MessagesSquare, "Germany-based team", "Direct, local insight", "about"],
  [Route, "End-to-end support", "From application to arrival", "services"],
];

const options = [
  [
    "bachelors-in-germany",
    "Bachelor’s in Germany",
    "Check your school qualifications and explore direct entry or a foundation year.",
    "campus",
  ],
  [
    "masters-in-germany",
    "Master’s in Germany",
    "Match your coursework and research interests with the right master’s program.",
    "library",
  ],
  [
    "study-pathways",
    "Explore study fields",
    "Compare six subject areas, from engineering to business and applied sciences.",
    "germany-students-campus",
  ],
];

export default function Hero() {
  return (
    <>
      <section className="relative isolate overflow-clip bg-[#f7faff] dark:bg-[#091424]">
        <div
          data-intro
          className="wrap relative z-10 flex flex-col items-start pb-6 pt-12 sm:pt-16 md:min-h-[520px] md:justify-center md:py-16 lg:min-h-[clamp(560px,44vw,710px)]"
        >
          <p className="section-label !text-ink">
            <span
              className="h-[15px] w-[23px] rounded-[2px] bg-[linear-gradient(#181818_33.33%,#dd2234_33.33%_66.66%,#ffce00_66.66%)] shadow-sm"
              aria-hidden="true"
            />{" "}
            Germany education specialists
          </p>
          <h1 className="mt-7 font-display text-[clamp(39px,11.4vw,74px)] font-medium leading-[1.04] tracking-[-.045em] max-[340px]:text-[37px] text-ink md:text-[5.55vw] lg:text-[clamp(62px,5.65vw,94px)]">
            Study in Germany
            <br />
            with{" "}
            <em className="relative whitespace-nowrap font-normal text-action">
              confidence.
              <svg
                viewBox="0 0 330 18"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="ink-stroke absolute -bottom-[.06em] left-0 h-[.21em] w-full overflow-visible fill-[#eeb238]"
              >
                <path d="M2 14Q94 -4 231 3Q280 5 329 14Q332 17 326 16Q189 1 5 18Q-2 18 2 14Z" />
              </svg>
            </em>
          </h1>
          <p className="mt-7 max-w-[510px] text-[16px] leading-[1.7] text-body sm:text-lg md:w-[45%] lg:mt-8 lg:text-[19px]">
            We guide you from choosing the right public university to submitting
            your application, preparing for your visa and settling into life in
            Germany.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 max-[440px]:w-full max-[379px]:[&_a]:w-full md:max-lg:gap-2 lg:mt-9 lg:gap-4">
            <Link
              className="btn-primary max-[490px]:min-h-12 max-[490px]:px-4 max-[490px]:text-[13px] md:max-lg:px-4 md:max-lg:text-sm"
              to={hrefFor("consultation")}
            >
              Free profile review{" "}
              <ArrowRight className="size-[18px]" aria-hidden="true" />
            </Link>
            <Link
              className="btn-secondary max-[490px]:min-h-12 max-[490px]:px-4 max-[490px]:text-[13px] md:max-lg:px-4 md:max-lg:text-sm"
              to={hrefFor("services")}
            >
              Our services{" "}
              <ArrowUpRight className="size-[17px]" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="hero-scene relative h-[75vw] max-h-[455px] sm:h-[58vw] md:absolute md:inset-0 md:h-auto md:max-h-none">
          <ResponsiveImage
            name="heidelberg"
            priority
            sizes="(max-width:767px) 165vw, (max-width:1023px) 1150px, 100vw"
            className="hero-photo dark:brightness-[.82] size-full object-cover object-[89%_top] md:object-[61%_top] lg:object-top"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#f7faff,transparent_16%)] md:bg-[linear-gradient(90deg,#f7faff_0%,rgba(247,250,255,.99)_27%,rgba(247,250,255,.96)_39%,rgba(247,250,255,.65)_49%,transparent_61%)] dark:bg-[linear-gradient(180deg,#091424,transparent_22%)] dark:md:bg-[linear-gradient(90deg,#091424_0%,rgba(9,20,36,.99)_29%,rgba(9,20,36,.90)_41%,rgba(9,20,36,.42)_54%,rgba(9,20,36,.08)_69%)]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-950/40 to-transparent md:left-1/2" />
          <div className="wrap absolute inset-x-0 bottom-5 flex items-center justify-end gap-1.5 text-xs font-medium text-white [text-shadow:0_1px_5px_rgba(0,0,0,.6)] md:bottom-7 sm:text-sm">
            <MapPin className="size-4" aria-hidden="true" />
            Heidelberg, Germany
          </div>
        </div>
      </section>
      <nav
        aria-label="What we offer"
        className="border-y border-line bg-surface"
      >
        <div
          data-stagger
          className="wrap grid grid-cols-2 gap-y-7 py-8 md:py-10 lg:grid-cols-4 lg:divide-x lg:divide-ink/10 xl:py-11"
        >
          {benefits.map(([Icon, title, description, slug]) => (
            <Link
              key={slug}
              to={hrefFor(slug)}
              className="group flex flex-col items-start gap-2 pl-1 sm:flex-row sm:items-center sm:gap-4 lg:max-xl:gap-2 lg:justify-center lg:pl-0 lg:first:justify-start lg:last:justify-end"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#edf3ff] dark:bg-blue-400/15 text-action transition group-hover:bg-brand-600 group-hover:text-white sm:size-14 lg:max-xl:size-11">
                <Icon
                  strokeWidth={1.65}
                  className="size-6 sm:size-7"
                  aria-hidden="true"
                />
              </span>
              <span>
                <strong className="block text-sm font-bold tracking-[-.025em] text-ink sm:text-base lg:max-xl:text-[14px] xl:text-[17px]">
                  {title}
                </strong>
                <span className="mt-1 block text-xs text-body sm:text-sm lg:max-xl:text-xs">
                  {description}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </nav>
      <section className="wrap py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="section-label">Study options</p>
            <h2 className="section-title">Where would you like to start?</h2>
          </div>
          <Link
            className="mb-2 inline-flex items-center gap-2 font-bold text-action hover:underline"
            to={hrefFor("guides")}
          >
            All study guides <ArrowRight className="size-5" />
          </Link>
        </div>
        <div className="mt-9 grid gap-7 md:grid-cols-3">
          {options.map(([slug, title, description, image]) => (
            <Link key={slug} to={hrefFor(slug)} className="reveal group">
              <div className="aspect-[1.57] overflow-hidden rounded-2xl">
                <ResponsiveImage
                  name={image}
                  sizes="(min-width:768px) 32vw, 95vw"
                  className="size-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-6 flex items-center justify-between gap-2 font-display text-[28px] font-medium leading-tight tracking-tight text-ink group-hover:text-action">
                {title}
                <ArrowUpRight className="size-5 shrink-0 text-action" />
              </h3>
              <p className="mt-2 leading-7 text-body">{description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-soft">
        <div className="wrap grid items-center gap-10 py-16 md:grid-cols-2 lg:gap-20 lg:py-24">
          <ResponsiveImage
            name="eurostep-consultation"
            className="aspect-[1.28] w-full rounded-2xl object-cover object-[center_40%]"
          />
          <div>
            <p className="section-label">About EuroStep</p>
            <h2 className="section-title">
              Advice from Germany, tailored to your goals.
            </h2>
            <p className="mt-5 text-lg leading-8 text-body">
              We start with your transcript, budget and ambitions. Together, we
              compare courses, check subject requirements and build a shortlist
              you can explain with confidence.
            </p>
            <div className="mt-7 flex flex-wrap gap-6 font-bold text-action">
              <Link
                className="inline-flex items-center gap-2 hover:underline"
                to={hrefFor("about")}
              >
                Our approach <ArrowRight className="size-4" />
              </Link>
              <Link
                className="inline-flex items-center gap-2 hover:underline"
                to={hrefFor("success-stories")}
              >
                Student stories <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
