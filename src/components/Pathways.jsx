import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Cog,
  Cpu,
  Leaf,
  Microscope,
  RadioTower,
} from "lucide-react";

const pathways = [
  {
    Icon: Cpu,
    theme: "[--accent:#2563eb] [--tint:#eef4ff]",
    category: "Technology",
    title: "Computer Science & AI",
    description:
      "Explore data science, artificial intelligence, software engineering and information systems.",
    detail: "Coursework match · Projects · Technical prerequisites",
  },
  {
    Icon: Cog,
    theme: "[--accent:#f97360] [--tint:#fff1ed]",
    category: "Engineering",
    title: "Mechanical & Automotive",
    description:
      "Identify programs in production, mobility, mechatronics, design and advanced manufacturing.",
    detail: "Module mapping · CAD profile · Industry focus",
  },
  {
    Icon: Leaf,
    theme: "[--accent:#0d9488] [--tint:#eaf9f6]",
    category: "Sustainability",
    title: "Energy & Environment",
    description:
      "Plan for renewable energy, environmental engineering and sustainability-led study routes.",
    detail: "Research interests · Lab work · Career direction",
  },
  {
    Icon: ChartNoAxesCombined,
    theme: "[--accent:#7c3aed] [--tint:#f4efff]",
    category: "Management",
    title: "Business & Analytics",
    description:
      "Compare management, finance, supply chain and business analytics programs with clear outcomes.",
    detail: "Quantitative fit · Experience · Career value",
  },
  {
    Icon: RadioTower,
    theme: "[--accent:#dfa526] [--tint:#fff8e7]",
    category: "Core engineering",
    title: "Electrical & Electronics",
    description:
      "Review embedded systems, communications, automation and power engineering specializations.",
    detail: "Core subjects · Tools · Specialization alignment",
  },
  {
    Icon: Microscope,
    theme: "[--accent:#06b6d4] [--tint:#ebfbfd]",
    category: "Research",
    title: "Sciences & Interdisciplinary",
    description:
      "Build a focused route across applied sciences, materials, biotechnology and emerging fields.",
    detail: "Academic depth · Research fit · Future options",
  },
];

export default function Pathways() {
  return (
    <section
      id="pathways"
      className="relative overflow-hidden bg-white bg-pathways py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[.78fr_1.22fr] lg:items-end">
          <div className="reveal">
            <p className="section-label">Study pathways</p>
            <h2 className="section-title">
              Find a program direction that fits your background and ambition.
            </h2>
          </div>
          <div className="reveal">
            <p className="max-w-2xl text-base leading-8 text-slate-600 lg:ml-auto">
              A successful shortlist starts with subject fit—not only rankings.
              We map your previous coursework, projects and career goals to
              relevant English- and German-taught options.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pathways.map(
            ({ Icon, theme, category, title, description, detail }) => (
              <article
                key={title}
                className={`
                  reveal relative overflow-hidden rounded-3xl border
                  border-[color-mix(in_srgb,var(--accent)_20%,white)]
                  bg-[linear-gradient(145deg,var(--tint),white_64%)] p-7 shadow-[0_16px_42px_rgba(7,29,65,.07)]
                  after:absolute after:-right-11 after:-top-[45px] after:size-[110px] after:rounded-full
                  after:border-[23px] after:border-[color-mix(in_srgb,var(--accent)_15%,transparent)]
                  hover:-translate-y-1.5 hover:shadow-[0_24px_54px_rgba(7,29,65,.12)] min-[521px]:min-h-[310px]
                  ${theme}
                `}
              >
                <span className="mb-7 grid size-[52px] place-items-center rounded-[15px] bg-[var(--accent)] text-white shadow-[0_10px_24px_color-mix(in_srgb,var(--accent)_28%,transparent)]">
                  <Icon aria-hidden="true" />
                </span>
                <p className="mb-1.5 text-[11px] font-extrabold uppercase tracking-[.13em] text-[var(--accent)]">
                  {category}
                </p>
                <h3 className="font-display text-[19px] font-extrabold text-brand-900">
                  {title}
                </h3>
                <p className="mb-[22px] mt-[13px] text-sm leading-[1.7] text-slate-500">
                  {description}
                </p>
                <span className="block border-t border-[color-mix(in_srgb,var(--accent)_17%,white)] pt-[17px] text-[11px] font-bold leading-[1.6] text-slate-600">
                  {detail}
                </span>
              </article>
            ),
          )}
        </div>

        <div className="flex flex-col items-start justify-between gap-6 rounded-[20px] border border-[#dbe5f3] bg-white px-7 py-6 shadow-[0_12px_35px_rgba(7,29,65,.06)] md:flex-row md:items-center mt-8 reveal">
          <div>
            <strong className="font-display text-brand-900">
              Not sure which specialization fits?
            </strong>
            <p className="mt-1 text-[13px] text-slate-500">
              Bring your transcript and goals—we will help you compare realistic
              directions.
            </p>
          </div>
          <a
            className="inline-flex min-h-12 flex-none items-center justify-center gap-[9px] rounded-xl px-5 text-[13px] font-extrabold transition duration-200 hover:-translate-y-0.5 max-[521px]:w-full bg-accent-blue text-white hover:bg-blue-700"
            href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20please%20help%20me%20choose%20a%20suitable%20study%20program."
            target="_blank"
            rel="noopener noreferrer"
          >
            Discuss my study options{" "}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
