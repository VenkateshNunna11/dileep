import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Plane,
  Search,
  UserRoundCheck,
} from "lucide-react";

const services = [
  {
    Icon: UserRoundCheck,
    cardStyle: "border-slate-200 border-t-accent-blue bg-white text-brand-900",
    iconStyle: "bg-gold-100 text-brand-900",
    title: "Profile evaluation",
    description:
      "Detailed review of your academics, backlogs, work experience, language scores, budget, preferred field and target intake.",
    items: [
      "Eligibility assessment",
      "Strengths and gap analysis",
      "Recommended next steps",
    ],
  },
  {
    Icon: Search,
    cardStyle: "border-slate-200 border-t-accent-coral bg-white text-brand-900",
    iconStyle: "bg-[#fff0ed] text-[#d84a3a]",
    title: "University shortlisting",
    description:
      "A balanced selection of ambitious, moderate and safer university options matched to your academic background.",
    items: [
      "Public universities first",
      "Program compatibility review",
      "Deadline and requirement mapping",
    ],
  },
  {
    Icon: ClipboardCheck,
    cardStyle: "border-slate-200 border-t-accent-teal bg-white text-brand-900",
    iconStyle: "bg-[#e5f8f4] text-[#087c72]",
    title: "Application management",
    description:
      "Organized support for direct applications and application portals, with careful tracking of each submission.",
    items: [
      "Application checklist",
      "Document verification",
      "Status and deadline follow-up",
    ],
  },
  {
    Icon: FileText,
    cardStyle:
      "border-slate-200 border-t-accent-violet bg-white text-brand-900",
    iconStyle: "bg-[#f2ebff] text-violet-700",
    title: "SOP, CV and LOR guidance",
    description:
      "Structured guidance to present your academic journey, motivation, experience and career direction clearly.",
    items: [
      "German-format CV review",
      "SOP structure and feedback",
      "LOR content guidance",
    ],
  },
  {
    Icon: BadgeCheck,
    cardStyle: "border-slate-200 border-t-accent-cyan bg-white text-brand-900",
    iconStyle: "bg-[#e7f9fc] text-[#087f91]",
    title: "APS guidance",
    description:
      "Step-by-step assistance to understand the APS process and prepare the required academic documentation.",
    items: [
      "Document checklist",
      "Application-stage guidance",
      "Progress follow-up support",
    ],
  },
  {
    Icon: GraduationCap,
    cardStyle: "border-slate-200 border-t-gold-500 bg-white text-brand-900",
    iconStyle: "bg-gold-100 text-brand-900",
    title: "Scholarship consultation",
    description:
      "Support to explore relevant funding opportunities and prepare a stronger scholarship application where eligible.",
    items: ["Eligibility screening", "Document planning", "Application review"],
  },
  {
    Icon: Landmark,
    cardStyle: "border-slate-200 border-t-accent-teal bg-white text-brand-900",
    iconStyle: "bg-[#e5f8f4] text-[#087c72]",
    title: "Blocked account and visa",
    description:
      "Practical guidance for financial preparation, health insurance documentation and the student visa process.",
    items: [
      "Blocked account guidance",
      "Visa document checklist",
      "Interview preparation",
    ],
  },
  {
    Icon: Plane,
    cardStyle: "border-slate-200 border-t-accent-coral bg-white text-brand-900",
    iconStyle: "bg-[#fff0ed] text-[#d84a3a]",
    title: "Pre-departure support",
    description:
      "Prepare confidently for travel, accommodation, enrolment and the essential tasks after reaching Germany.",
    items: [
      "Travel preparation",
      "Accommodation guidance",
      "Arrival essentials",
    ],
  },
  {
    Icon: HeartHandshake,
    title: "Ongoing student support",
    description:
      "Our relationship does not end with the admission letter. Students can continue to reach us as they transition to Germany.",
    cardStyle:
      "border-brand-900 border-t-gold-400 bg-brand-900 bg-[radial-gradient(circle_at_88%_8%,rgba(239,189,76,.22),transparent_32%)] text-white",
    iconStyle: "bg-gold-400 text-brand-900",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-slate-50 bg-services py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center reveal">
          <p className="section-label justify-center">
            Complete consultancy services
          </p>
          <h2 className="section-title">
            Professional support from your first question to your first day in
            Germany.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Choose complete support or speak with us about the specific stage
            where you need help.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(
            ({ Icon, title, description, items, cardStyle, iconStyle }) => (
              <article
                key={title}
                className={`
                  reveal relative min-h-[370px] overflow-hidden rounded-[22px] border border-t-4 px-7 py-8
                  shadow-[0_10px_30px_rgba(7,29,65,.04)] after:absolute after:inset-x-0 after:bottom-0
                  after:h-[5px] after:origin-left after:scale-x-0 after:bg-flag after:transition-transform
                  hover:-translate-y-1.5 hover:shadow-[0_20px_48px_rgba(7,29,65,.1)] hover:after:scale-x-100
                  max-[521px]:min-h-[350px] max-[521px]:px-[23px] max-[521px]:py-[27px]
                  ${cardStyle}
                `}
              >
                <span
                  className={`mb-[38px] grid size-[52px] place-items-center rounded-[14px] ${iconStyle}`}
                >
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="mb-[13px] font-display text-lg font-extrabold leading-[1.35]">
                  {title}
                </h3>
                <p
                  className={`text-[15px] leading-[1.7] ${items ? "text-slate-500" : "text-white/[.68]"}`}
                >
                  {description}
                </p>
                {items ? (
                  <ul className="mt-5 grid gap-2 border-t border-slate-200 pt-[18px]">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="relative pl-[18px] text-[12px] font-semibold text-slate-600 before:absolute before:left-0 before:top-2 before:size-1.5 before:rounded-full before:bg-gold-500"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <a
                    className="absolute bottom-8 left-7 inline-flex items-center gap-2 text-[13px] font-extrabold text-gold-400"
                    href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20would%20like%20to%20understand%20your%20complete%20consultancy%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Discuss complete support{" "}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
