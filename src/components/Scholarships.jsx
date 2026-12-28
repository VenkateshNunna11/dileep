import ResponsiveImage from "./ResponsiveImage";

const topics = [
  {
    title: "Opportunity review",
    description: "Assess scholarships relevant to your program and profile.",
  },
  {
    title: "Eligibility check",
    description: "Understand academic, language and experience requirements.",
  },
  {
    title: "Document support",
    description: "Plan motivation letters, CV and required evidence.",
  },
  {
    title: "Budget planning",
    description:
      "Prepare for tuition, living costs and financial documentation.",
  },
];

export default function Scholarships() {
  return (
    <section className="bg-gold-50 py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8">
        <div className="reveal">
          <p className="section-label">Scholarship and financial planning</p>
          <h2 className="section-title">
            Explore funding with realistic expectations and better preparation.
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-600">
            Scholarship eligibility varies by provider, course, academic merit
            and personal background. We help students identify relevant
            opportunities, understand the requirements and prepare the
            supporting documents carefully.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {topics.map(({ title, description }) => (
              <div
                key={title}
                className="min-h-[130px] rounded-2xl border border-gold-500/[.28] bg-white/70 p-[22px]"
              >
                <strong className="mb-2 block font-display text-[15px] text-brand-900">
                  {title}
                </strong>
                <span className="text-[13px] leading-[1.6] text-slate-500">
                  {description}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative reveal">
          <ResponsiveImage
            name="scholarship-financial-planning"
            sizes="(min-width: 1280px) 546px, (min-width: 1024px) 43vw, 94vw"
            className="h-[500px] w-full rounded-3xl object-cover shadow-soft"
            alt="Student reviewing scholarship and financial planning documents"
          />
          <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-white/50 bg-white/95 p-6 shadow-card backdrop-blur">
            <p className="mb-2 text-xs font-bold uppercase tracking-[.14em] text-gold-600">
              Important
            </p>
            <p className="mb-0 text-sm leading-6 text-slate-600">
              Scholarships are competitive and cannot be guaranteed. Our
              commitment is to provide an honest eligibility assessment and
              strong application guidance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
