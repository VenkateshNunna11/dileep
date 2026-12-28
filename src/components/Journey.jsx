import { ArrowRight } from "lucide-react";

const steps = [
  {
    title: "Discovery call",
    description:
      "Understand your study goals, academic background and concerns.",
  },
  {
    title: "Profile strategy",
    description: "Create a practical university and program selection plan.",
  },
  {
    title: "Document preparation",
    description:
      "Organize academic records and strengthen application documents.",
  },
  {
    title: "Applications",
    description:
      "Submit carefully, track deadlines and respond to requirements.",
  },
  {
    title: "Admission and visa",
    description:
      "Evaluate offers and prepare finances, APS and visa documents.",
  },
  {
    title: "Move to Germany",
    description: "Prepare for travel, accommodation, enrolment and arrival.",
  },
];

const reasons = [
  {
    title: "Public university preference",
    description:
      "We explore quality public options before recommending higher-cost alternatives.",
    theme: "border-accent-blue bg-[#eef4ff]",
  },
  {
    title: "Honest profile assessment",
    description:
      "Students receive realistic guidance about opportunities, gaps and preparation.",
    theme: "border-accent-teal bg-[#eaf9f6]",
  },
  {
    title: "Direct communication",
    description:
      "Questions are handled personally, with clear explanations throughout the journey.",
    theme: "border-accent-coral bg-[#fff1ed]",
  },
  {
    title: "Germany-based perspective",
    description:
      "Practical insight helps students prepare for both admission and student life.",
    theme: "border-accent-violet bg-[#f4efff]",
  },
];

export default function Journey() {
  return (
    <>
      <section className="bg-slate-50 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[.75fr_1.25fr]">
            <div className="reveal">
              <p className="section-label">How the journey works</p>
              <h2 className="section-title">
                A structured process with clear next steps.
              </h2>
              <p className="mt-6 leading-8 text-slate-600">
                Every student journey is different, but the right sequence
                prevents missed deadlines and unnecessary confusion.
              </p>
              <a
                className="mt-8 inline-flex font-bold text-brand-900 underline decoration-gold-500 decoration-2 underline-offset-8"
                href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20please%20help%20me%20plan%20my%20application%20timeline."
                target="_blank"
                rel="noopener noreferrer"
              >
                Plan my application timeline{" "}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 reveal">
              {steps.map(({ title, description }, index) => (
                <li
                  key={title}
                  className="grid min-h-[150px] grid-cols-[45px_1fr] gap-4 rounded-[18px] border border-l-4 border-slate-200 bg-white p-6 [&:nth-child(3n+1)]:border-l-accent-blue [&:nth-child(3n+2)]:border-l-accent-teal [&:nth-child(3n)]:border-l-accent-violet"
                >
                  <span className="grid size-[45px] place-items-center rounded-full bg-gold-100 text-[12px] font-extrabold text-brand-900">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="mb-[7px] mt-[3px] font-display text-[15px] font-extrabold text-brand-900">
                      {title}
                    </h3>
                    <p className="text-[13px] leading-[1.6] text-slate-500">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center reveal">
            <p className="section-label justify-center">
              Why students choose us
            </p>
            <h2 className="section-title">
              Professional consultation with a student-first mindset.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ title, description, theme }, index) => (
              <div
                key={title}
                className={`reveal min-h-[250px] border-t-4 px-[25px] py-[30px] ${theme}`}
              >
                <span className="text-[12px] font-extrabold text-gold-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-3 mt-[42px] font-display text-[18px] font-extrabold text-brand-900">
                  {title}
                </h3>
                <p className="text-[13px] leading-[1.7] text-slate-500">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
