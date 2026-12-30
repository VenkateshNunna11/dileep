import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { hrefFor } from "../pages";
import ResponsiveImage from "./ResponsiveImage";

export default function PageIntro({ page, children }) {
  return (
    <section className="bg-soft">
      <div className="wrap grid items-center gap-8 py-10 md:grid-cols-[1.1fr_1fr] md:gap-12 md:py-16 lg:gap-20">
        <div data-intro>
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap items-center gap-2 text-sm font-semibold text-action"
          >
            <Link to={hrefFor()} className="hover:underline">
              Home
            </Link>
            {page.steps && (
              <>
                <ChevronRight className="size-3.5" />
                <Link to={hrefFor("guides")} className="hover:underline">
                  Study guides
                </Link>
              </>
            )}
            <ChevronRight className="size-3.5" />
            <span aria-current="page" className="text-body">
              {page.label}
            </span>
          </nav>
          <h1 className="font-display text-[clamp(40px,5vw,68px)] font-medium leading-[1.04] tracking-[-.045em] text-ink">
            {page.heading || page.label}
          </h1>
          <p className="mt-5 max-w-xl leading-[1.7] text-body lg:text-lg">
            {page.intro || page.description}
          </p>
          {children}
        </div>
        <ResponsiveImage
          name={page.image}
          priority
          className={`aspect-[1.7] w-full rounded-[22px] object-cover md:aspect-[1.35] lg:aspect-[1.52] ${page.image === "heidelberg" ? "object-right-top" : "object-[center_40%]"}`}
        />
      </div>
    </section>
  );
}
