import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { hrefFor } from "../pages";
import { plans } from "../plans";

export default function StudyPlan({ slug }) {
  const plan = plans[slug];
  if (!plan) return null;
  const { title, intro, notes, link } = plan;
  return (
    <section
      className="border-t border-line bg-gradient-to-b from-canvas to-soft"
      aria-labelledby="plan-title"
    >
      <div className="wrap grid items-start gap-9 py-16 lg:grid-cols-[1fr_1.4fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:py-24 xl:gap-x-24">
        <div>
          <p className="section-label">
            <span className="h-px w-8 bg-gold-500" aria-hidden="true" />
            {plan.label || "In practice"}
          </p>
          <h2 id="plan-title" className="section-title text-balance">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8">{intro}</p>
        </div>
        <ol data-stagger className="space-y-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {notes.map(([heading, body], i) => (
            <li key={heading} className="relative flex gap-4 sm:gap-6">
              {i < notes.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-8 left-5 top-10 w-px bg-line"
                />
              )}
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-sm font-bold text-action"
              >
                0{i + 1}
              </span>
              <div>
                <h3 className="mt-1.5 text-lg font-bold tracking-tight text-ink sm:text-xl">
                  {heading}
                </h3>
                <p className="mt-2 leading-7">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link
          className="inline-flex justify-self-start items-center gap-3 font-bold text-action hover:underline"
          to={hrefFor(link[0])}
        >
          {link[1]}{" "}
          <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
        </Link>
      </div>
    </section>
  );
}
