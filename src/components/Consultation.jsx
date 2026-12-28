import {
  CalendarCheck,
  Compass,
  GraduationCap,
  ListChecks,
  Route,
} from "lucide-react";

const topics = [
  {
    title: "Your academic profile",
    description:
      "Degree, CGPA, subjects, backlogs, projects, research and work experience.",
    Icon: GraduationCap,
  },
  {
    title: "Your study direction",
    description:
      "Preferred specialization, suitable degree level and realistic program choices.",
    Icon: Compass,
  },
  {
    title: "Your admission readiness",
    description:
      "Language scores, APS status, documentation, timeline and improvement areas.",
    Icon: ListChecks,
  },
  {
    title: "Your application strategy",
    description:
      "University mix, upcoming deadlines, budget considerations and next actions.",
    Icon: Route,
  },
];

export default function Consultation() {
  return (
    <section id="consultation" className="py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[32px] bg-consultation shadow-soft lg:grid-cols-[.95fr_1.05fr]">
          <div className="relative p-8 text-white sm:p-12 lg:p-16 reveal">
            <div className="absolute right-0 top-0 h-48 w-48 rounded-bl-full bg-gold-500/10"></div>
            <p className="section-label text-gold-400">
              Your first consultation
            </p>
            <h2 className="relative mt-4 font-display text-4xl font-extrabold tracking-[-.04em] sm:text-5xl">
              A clear roadmap before you make a commitment.
            </h2>
            <p className="relative mt-6 leading-8 text-white/70">
              The consultation is designed to give you useful direction. We
              listen to your goals, assess your current profile and explain the
              most practical way forward.
            </p>
            <a
              className="relative mt-8 inline-flex min-h-14 items-center justify-center rounded-xl bg-gold-500 px-7 text-sm font-bold text-brand-950 transition hover:bg-gold-400"
              href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20would%20like%20to%20book%20my%20profile%20consultation."
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarCheck className="mr-3 h-4 w-4" aria-hidden="true" />
              Book profile consultation
            </a>
          </div>
          <div className="bg-white p-8 sm:p-12 lg:p-16 reveal">
            <p className="mb-7 text-xs font-bold uppercase tracking-[.16em] text-gold-600">
              What we discuss
            </p>
            <div className="space-y-6">
              {topics.map(({ Icon, title, description }) => (
                <div
                  key={title}
                  className="grid grid-cols-[46px_1fr] items-start gap-[17px]"
                >
                  <span className="grid size-[46px] place-items-center rounded-xl bg-brand-50 text-brand-800">
                    <Icon className="size-[21px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="mb-[5px] font-display text-[15px] font-extrabold text-brand-900">
                      {title}
                    </h3>
                    <p className="text-sm leading-[1.6] text-slate-500">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-gold-500/30 bg-gold-50 p-5">
              <p className="mb-1 text-sm font-bold text-brand-900">
                Helpful documents for the consultation
              </p>
              <p className="mb-0 text-sm leading-6 text-slate-600">
                Latest CV, academic transcripts, IELTS/German score if
                available, and a short note about your preferred program and
                intake.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
