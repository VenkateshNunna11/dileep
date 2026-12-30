import { Link } from "react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { hrefFor, studyGuides } from "../pages";
import ResponsiveImage from "./ResponsiveImage";

const categories = {
  Degrees: [
    "study-in-germany",
    "masters-in-germany",
    "bachelors-in-germany",
    "german-public-universities",
  ],
  "Documents & visas": ["aps-certificate-germany", "germany-student-visa"],
  Funding: ["blocked-account-germany", "scholarships-in-germany"],
};
export default function GuideDirectory() {
  const [filter, setFilter] = useState("All guides");
  const visible = studyGuides.filter(
    ({ slug }) => !categories[filter] || categories[filter].includes(slug),
  );
  return (
    <section className="wrap py-14 lg:py-20">
      <div
        className="mb-9 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter study guides"
      >
        {["All guides", ...Object.keys(categories)].map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={filter === label}
            className="rounded-full border border-line px-4 py-2.5 text-sm font-bold text-ink transition hover:border-action aria-pressed:border-brand-600 aria-pressed:bg-brand-600 aria-pressed:text-white"
            onClick={() => setFilter(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {visible.length} guides
      </p>
      <div
        data-stagger
        className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((guide) => (
          <Link key={guide.slug} to={hrefFor(guide.slug)} className="group">
            <div className="aspect-[1.8] overflow-hidden rounded-2xl">
              <ResponsiveImage
                name={guide.image}
                className={`size-full object-cover transition duration-500 group-hover:scale-105 ${guide.image === "heidelberg" ? "object-right-top" : "object-[center_40%]"}`}
                sizes="(min-width:1024px) 32vw, (min-width:640px) 46vw, 94vw"
              />
            </div>
            <h2 className="mt-5 flex items-start justify-between gap-2 font-display text-[27px] font-medium leading-tight tracking-tight text-ink group-hover:text-action">
              {guide.label}
              <ArrowUpRight className="size-5 shrink-0 text-action" />
            </h2>
            <p className="mt-2 leading-7 text-body">{guide.description}</p>
          </Link>
        ))}
      </div>
      <Link to={hrefFor("study-pathways")} className="btn-secondary mt-10">
        Explore study fields <ArrowUpRight className="size-4" />
      </Link>
    </section>
  );
}
