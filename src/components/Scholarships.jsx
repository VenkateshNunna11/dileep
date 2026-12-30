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
    <section className="bg-gold-50 dark:bg-soft py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8">
        <div className="reveal">
          <p className="section-label">Scholarship and financial planning</p>
          <h2 className="section-title">Build a practical funding plan.</h2>
          <p className="mt-6 text-base leading-8 text-body">
            Scholarship eligibility varies by provider, course, academic merit
            and personal background. We help students identify relevant
            opportunities, understand the requirements and prepare the
            supporting documents carefully.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {topics.map(({ title, description }) => (
              <div
                key={title}
                className="min-h-[130px] rounded-2xl border border-gold-500/[.28] bg-surface/70 p-[22px]"
              >
                <strong className="mb-2 block text-[16px] text-ink">
                  {title}
                </strong>
                <span className="text-sm leading-[1.65] text-muted">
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
          <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-white/50 dark:border-line bg-surface/95 p-6 shadow-card backdrop-blur">
            <p className="mb-2 text-xs font-bold uppercase tracking-[.14em] text-gold-600 dark:text-gold-400">
              Important
            </p>
            <p className="mb-0 text-sm leading-6 text-body">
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
