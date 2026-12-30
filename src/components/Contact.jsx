import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { hrefFor } from "../pages";

export default function Contact() {
  return (
    <section className="bg-brand-800 text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-7 py-14 lg:py-16">
        <div>
          <h2 className="font-display text-4xl font-medium tracking-tight lg:text-[46px]">
            Ready to plan your studies?
          </h2>
          <p className="mt-3 max-w-xl leading-7 text-white/80">
            Talk through your course choices, eligibility and next steps with
            our team.
          </p>
        </div>
        <Link
          className="btn-primary bg-white text-brand-900 hover:bg-gold-100"
          to={hrefFor("consultation")}
        >
          Book a free consultation <ArrowUpRight className="size-5" />
        </Link>
      </div>
    </section>
  );
}
