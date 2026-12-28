import { ChevronDown, MessageCircle } from "lucide-react";

const questions = [
  {
    question: "Do you help students apply to German public universities?",
    answer:
      "Yes. Public universities are our first preference wherever the student’s academic profile and chosen program provide a suitable match.",
  },
  {
    question: "Can students with a lower CGPA still receive guidance?",
    answer:
      "Yes. We review the complete profile, including relevant coursework, projects, experience, language scores and program fit. The consultation focuses on realistic opportunities and ways to strengthen the application.",
  },
  {
    question: "Which intakes do you support?",
    answer:
      "We support students planning for summer and winter intakes. The right preparation timeline depends on the course, university deadlines, APS status and visa processing time.",
  },
  {
    question: "Do you guarantee admission or scholarships?",
    answer:
      "No consultancy can ethically guarantee a university admit, visa or scholarship. We provide honest assessment, professional preparation and careful application support to improve the quality of your submission.",
  },
  {
    question: "Can I get help after receiving an admission letter?",
    answer:
      "Yes. We provide guidance for evaluating offers, blocked accounts, health insurance, visa preparation, accommodation, travel and important arrival tasks in Germany.",
  },
  {
    question: "What should I send for a profile evaluation?",
    answer:
      "Share your latest CV, academic transcripts, language scores if available, preferred course, target intake and any specific universities you are considering.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-brand-50 bg-faq py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[.7fr_1.3fr] lg:px-8">
        <div className="reveal">
          <p className="section-label">Frequently asked questions</p>
          <h2 className="section-title">Clear answers before you begin.</h2>
          <p className="mt-6 leading-8 text-slate-600">
            Have a question specific to your background? Message our Germany
            team for a personal response.
          </p>
          <a
            className="mt-7 inline-flex rounded-xl bg-[#1eaa59] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#178d49]"
            href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20have%20a%20question%20about%20studying%20in%20Germany."
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
            Ask on WhatsApp
          </a>
        </div>
        <div className="space-y-3 reveal">
          {questions.map(({ question, answer }) => (
            <details
              key={question}
              className="group overflow-hidden rounded-[15px] border border-[#dce4ef] bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-6 py-[22px] font-display text-[15px] font-extrabold text-brand-900 [&::-webkit-details-marker]:hidden">
                {question}
                <span className="grid size-[30px] shrink-0 place-items-center rounded-full bg-brand-50 transition-transform duration-200 group-open:rotate-180">
                  <ChevronDown className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="px-6 pb-[22px] text-sm leading-[1.75] text-slate-500">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
