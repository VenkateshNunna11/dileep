import { ArrowUpRight, ChevronRight } from "lucide-react";
import Stories from "./Stories";
import Results from "./Results";
import Contact from "./Contact";

export default function Guide({ guide }) {
  return (
    <>
      <article id="top" className="bg-hero px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex items-center gap-2 text-sm font-semibold text-slate-600"
          >
            <a href={import.meta.env.BASE_URL} className="hover:underline">
              Home
            </a>
            <ChevronRight className="size-4" aria-hidden="true" />
            <span aria-current="page">{guide.label}</span>
          </nav>
          <p className="section-label">EuroStep Germany</p>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight text-brand-900 sm:text-5xl">
            {guide.title.split(" | ").join(" — ")}
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">{guide.intro}</p>
          {guide.steps?.map(([title, body]) => (
            <section key={title} className="mt-10">
              <h2 className="font-display text-2xl font-extrabold text-brand-900">
                {title}
              </h2>
              <p className="mt-3 leading-7 text-slate-700">{body}</p>
            </section>
          ))}
          {guide.sources && (
            <aside className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="mb-4 font-display text-lg font-extrabold text-brand-900">
                Official resources
              </h2>
              <ul className="space-y-3">
                {guide.sources.map(([name, url]) => (
                  <li key={url}>
                    <a
                      className="inline-flex items-center gap-2 font-semibold text-brand-800 underline underline-offset-4"
                      href={url}
                    >
                      {name}
                      <ArrowUpRight
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </article>
      {guide.slug === "success-stories" && (
        <>
          <Stories />
          <Results />
        </>
      )}
      <Contact />
    </>
  );
}
