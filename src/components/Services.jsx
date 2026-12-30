import { Link } from "react-router";
import { hrefFor } from "../pages";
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
    link: ["consultation", "Request a profile review"],
    cardStyle: "border-line border-t-accent-blue bg-surface text-ink",
    iconStyle: "bg-gold-100 dark:bg-amber-400/15 text-ink",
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
    link: ["german-public-universities", "Compare public universities"],
    cardStyle: "border-line border-t-accent-coral bg-surface text-ink",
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
    link: ["study-in-germany", "Plan an application"],
    cardStyle: "border-line border-t-accent-teal bg-surface text-ink",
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
    link: ["guides", "View study guides"],
    cardStyle: "border-line border-t-accent-violet bg-surface text-ink",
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
    link: ["aps-certificate-germany", "Read the APS guide"],
    cardStyle: "border-line border-t-accent-cyan bg-surface text-ink",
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
    link: ["scholarships-in-germany", "Explore funding"],
    cardStyle: "border-line border-t-gold-500 bg-surface text-ink",
    iconStyle: "bg-gold-100 dark:bg-amber-400/15 text-ink",
    title: "Scholarship consultation",
    description:
      "Support to explore relevant funding opportunities and prepare a stronger scholarship application where eligible.",
    items: ["Eligibility screening", "Document planning", "Application review"],
  },
  {
    Icon: Landmark,
    link: ["blocked-account-germany", "Compare account requirements"],
    cardStyle: "border-line border-t-accent-teal bg-surface text-ink",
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
    link: ["germany-student-visa", "Check visa preparation"],
    cardStyle: "border-line border-t-accent-coral bg-surface text-ink",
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
    <section id="services" className="bg-soft bg-services py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center reveal">
          <p className="section-label justify-center">Application support</p>
          <h2 className="section-title">Choose the support you need.</h2>
          <p className="mt-5 text-lg leading-8 text-body">
            Choose complete support or speak with us about the specific stage
            where you need help.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(
            ({
              Icon,
              title,
              description,
              items,
              cardStyle,
              iconStyle,
              link,
            }) => (
              <article
                key={title}
                className={`
                  reveal relative flex flex-col min-h-[370px] overflow-hidden rounded-2xl border border-t-4 px-7 py-8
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
                <h3 className="mb-[13px] text-[19px] font-bold leading-[1.35]">
                  {title}
                </h3>
                <p
                  className={`text-[15px] leading-[1.7] ${items ? "text-muted" : "text-white/[.68]"}`}
                >
                  {description}
                </p>
                {items ? (
                  <ul className="mt-5 grid gap-2 border-t border-line pt-[18px]">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="relative pl-[18px] text-[12px] font-semibold text-body before:absolute before:left-0 before:top-2 before:size-1.5 before:rounded-full before:bg-gold-500"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <a
                    className="mt-auto pt-6 inline-flex items-center gap-2 text-[13px] font-extrabold text-gold-400"
                    href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20would%20like%20to%20understand%20your%20complete%20consultancy%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Discuss complete support{" "}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )}
                {link && (
                  <Link
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-action hover:underline"
                    to={hrefFor(link[0])}
                  >
                    {link[1]}
                    <ArrowRight className="size-4" />
                  </Link>
                )}
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
