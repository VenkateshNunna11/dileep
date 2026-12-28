import {
  ArrowRight,
  CalendarDays,
  CircleDollarSign,
  FolderCheck,
  MapPinned,
} from "lucide-react";

const resources = [
  {
    title: "Document readiness",
    description:
      "Know which academic records, translations and supporting documents to prepare first.",
    Icon: FolderCheck,
    color: "bg-[#dff8ef]",
  },
  {
    title: "Deadline calendar",
    description:
      "Work backwards from your intake with milestones for tests, APS, applications and visa.",
    Icon: CalendarDays,
    color: "bg-[#fff0e8]",
  },
  {
    title: "Budget overview",
    description:
      "Plan application costs, financial proof, insurance, travel and early living expenses.",
    Icon: CircleDollarSign,
    color: "bg-[#eee8ff]",
  },
  {
    title: "Arrival checklist",
    description:
      "Prepare for accommodation, enrolment, registration and the practical first weeks.",
    Icon: MapPinned,
    color: "bg-[#e2f6ff]",
  },
];

export default function Resources() {
  return (
    <section className="bg-gradient-to-b from-white to-[#f6f8ff] py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-11 overflow-hidden rounded-[32px] bg-resources px-6 py-[34px] shadow-[0_28px_70px_rgba(7,29,65,.18)] md:p-12 lg:grid-cols-[.85fr_1.15fr] lg:p-16 reveal">
          <div className="self-center">
            <p className="section-label text-cyan-300">
              Prepare with confidence
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-.04em] text-white sm:text-5xl">
              Turn a big goal into a clear, manageable plan.
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-white/70">
              Beyond submissions, we help you understand the decisions behind
              each step—so you always know what is ready, what is missing and
              what comes next.
            </p>
            <a
              className="inline-flex min-h-12 flex-none items-center justify-center gap-[9px] rounded-xl px-5 text-[13px] font-extrabold transition duration-200 hover:-translate-y-0.5 max-[521px]:w-full mt-[30px] bg-white text-brand-900 hover:bg-[#eaf9ff]"
              href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20would%20like%20a%20personalized%20application%20readiness%20check."
              target="_blank"
              rel="noopener noreferrer"
            >
              Get my readiness check{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="grid gap-3.5 md:grid-cols-2">
            {resources.map(({ Icon, title, description, color }) => (
              <article
                key={title}
                className={`min-h-[205px] rounded-[20px] border border-white/[.54] p-6 ${color}`}
              >
                <span className="mb-[22px] grid size-11 place-items-center rounded-[13px] bg-brand-900 text-white">
                  <Icon className="size-[21px]" aria-hidden="true" />
                </span>
                <h3 className="mb-2 font-display text-[15px] font-extrabold text-brand-900">
                  {title}
                </h3>
                <p className="text-xs leading-[1.7] text-[#526178]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
