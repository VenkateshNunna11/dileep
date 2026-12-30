import ResponsiveImage from "./ResponsiveImage";

export default function About() {
  return (
    <section id="about" className="py-14 lg:py-20">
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
              We start with the courses that fit your goals and your budget.
            </p>
          </div>
        </div>
        <div className="reveal">
          <p className="section-label">About EuroStep Germany</p>
          <h2 className="section-title">How we build your shortlist.</h2>
          <p className="mt-6 text-base leading-8 text-body">
            Two degrees with the same title can have very different entry
            requirements. We look at the modules you studied, your projects and
            your career goals before recommending a course.
          </p>
          <p className="mt-4 text-base leading-8 text-body">
            For example, if you want to move from mechanical engineering into
            robotics, we compare your control systems and programming coursework
            with each program’s prerequisites. We flag any gaps, then check
            language requirements, costs and deadlines together.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-line p-5">
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-gold-100 dark:bg-amber-400/15 font-bold text-ink">
                01
              </span>
              <h3 className="font-bold text-ink">Realistic advice</h3>
              <p className="mb-0 mt-2 text-sm leading-6 text-muted">
                Clear expectations about eligibility, gaps and possible
                outcomes.
              </p>
            </div>
            <div className="rounded-2xl border border-line p-5">
              <span className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-soft font-bold text-ink">
                02
              </span>
              <h3 className="font-bold text-ink">Personal attention</h3>
              <p className="mb-0 mt-2 text-sm leading-6 text-muted">
                A shortlist with a reason for each university and a next step
                for each application.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
