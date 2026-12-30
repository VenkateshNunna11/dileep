import { Link } from "react-router";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { hrefFor, studyGuides } from "../pages";
import StudyPlan from "./StudyPlan";

export default function Guide({ guide, children }) {
  const next =
    studyGuides[(studyGuides.indexOf(guide) + 1) % studyGuides.length];
  return (
    <>
      <div className="wrap grid items-start gap-10 py-16 lg:grid-cols-[1fr_320px] lg:gap-24 lg:py-20">
        <article data-stagger className="space-y-10">
          {guide.steps.map(([title, body], i) => (
            <section key={title} className="flex items-start gap-4 sm:gap-6">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-soft text-sm font-bold text-action">
                0{i + 1}
              </span>
              <div>
                <h2 className="mt-1 font-display text-[30px] font-medium leading-tight tracking-tight text-ink">
                  {title}
                </h2>
                <p className="mt-3 text-[17px] leading-8 text-body">{body}</p>
              </div>
            </section>
          ))}
        </article>
        <aside className="rounded-2xl border border-line p-7 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl font-medium text-ink">
            Official resources
          </h2>
          <ul className="mt-5 space-y-4">
            {guide.sources.map(([name, url]) => (
              <li key={url}>
                <a
                  className="flex items-start justify-between gap-3 text-[15px] font-semibold text-action hover:underline"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {name}
                  <ArrowUpRight
                    className="mt-1 size-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t pt-5 text-sm leading-6 text-body">
            Check the latest requirements for your course and intake before
            applying.
          </p>
        </aside>
      </div>
      {children}
      <StudyPlan slug={guide.slug} />
      <nav
        aria-label="More guides"
        className="wrap py-10 flex flex-wrap justify-between gap-6 font-semibold text-action"
      >
        <Link
          className="inline-flex items-center gap-2 hover:underline"
          to={hrefFor("guides")}
        >
          <ArrowLeft className="size-4" /> All guides
        </Link>
        <Link
          className="inline-flex items-center gap-2 hover:underline"
          to={hrefFor(next.slug)}
        >
          {next.label} <ArrowRight className="size-4" />
        </Link>
      </nav>
    </>
  );
}
