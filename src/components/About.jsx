import ResponsiveImage from "./ResponsiveImage";

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative reveal">
          <ResponsiveImage
            name="eurostep-consultation"
            sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, 94vw"
            className="h-[520px] w-full rounded-3xl object-cover shadow-soft"
            alt="EuroStep education consultant discussing a student's Germany study plan"
          />
          <div className="absolute -bottom-6 left-5 right-5 rounded-2xl bg-brand-900 p-6 text-white shadow-xl sm:left-10 sm:right-auto sm:max-w-sm">
            <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-gold-400">
              Our approach
            </p>
            <p className="mb-0 font-display text-lg font-bold leading-7">
              We recommend the path that makes sense for the student—not the
              most expensive option.
            </p>
          </div>
        </div>
        <div className="reveal">
          <p className="section-label">About EuroStep Germany</p>
          <h2 className="section-title">
            Consultation built on honesty, preparation and real experience.
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-600">
            Studying abroad is a major academic and financial decision. Our role
            is to make that decision easier to understand. EuroStep Germany
            supports students with clear information, realistic university
            choices and personal guidance throughout the admission journey.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            We begin with public universities and explore suitable opportunities
            even when a student’s profile is not perfect. Each recommendation
            considers academic background, program compatibility, language
            requirements, budget, intake deadlines and future career direction.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5">
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-gold-100 font-bold text-brand-900">
                01
              </span>
              <h3 className="font-display font-bold text-brand-900">
                Realistic advice
              </h3>
              <p className="mb-0 mt-2 text-sm leading-6 text-slate-500">
                Clear expectations about eligibility, gaps and possible
                outcomes.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5">
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-brand-50 font-bold text-brand-900">
                02
              </span>
              <h3 className="font-display font-bold text-brand-900">
                Personal attention
              </h3>
              <p className="mb-0 mt-2 text-sm leading-6 text-slate-500">
                A plan based on your profile rather than a generic university
                list.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
