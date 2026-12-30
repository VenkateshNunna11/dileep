import { useState } from "react";
import { ChevronDown, MessageCircle, Search } from "lucide-react";

const questions = [
  {
    question: "Where should I start if I haven’t chosen a course?",
    answer:
      "List the modules and projects you enjoyed most and the kind of work you want to do. We can compare those interests with course handbooks, then narrow the list by intake, language and budget.",
  },
  {
    question: "What does the free profile review cover?",
    answer:
      "We discuss your academic background, the degree you want to pursue and your target intake. Together we identify questions to resolve before you shortlist universities, such as missing subject credits or language evidence.",
  },
  {
    question: "Can I apply before my language test results arrive?",
    answer:
      "Check the course’s application instructions for the date by which it needs proof of language ability. If the instructions are unclear, ask the admissions office in writing before planning around a later submission.",
  },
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
  {
    question: "How do I find the right application portal?",
    answer:
      "Start on the university’s page for your exact degree and intake. Follow the instructions for applicants with your qualification. If a preliminary review is listed, look for a second step on the university portal and record both deadlines.",
  },
  {
    question: "Do I need German for an English-taught course?",
    answer:
      "Check the admission regulations and the language of required modules, placements and exams. Ask the program coordinator about any German certificate and when it is due. Everyday German can also make renting a room and arranging appointments easier.",
  },
  {
    question: "How can I tell whether APS applies to me?",
    answer:
      "Use the APS India eligibility quiz and read the checklist for your education history. If you have qualifications from more than one country or your degree is still in progress, describe that situation when asking APS for clarification.",
  },
  {
    question: "How should I compare the cost of two public universities?",
    answer:
      "Keep separate rows for tuition, semester contributions, rent, utilities, insurance and travel to campus. Use the fee page for your degree and intake. A cheaper room outside the city may mean a longer commute and extra transport costs.",
  },
  {
    question: "When should I start researching scholarships?",
    answer:
      "Look at funding calls while you build your course shortlist. Record whether the application requires an offer letter, who sends the references and the award start date. Give referees enough time to review your project details before the closing date.",
  },
  {
    question: "What should I check before choosing a blocked account provider?",
    answer:
      "Confirm the current proof of funding requirements with the responsible German mission first. Ask providers for written information about setup, transfer costs, activation, payment timing and how to close the account if plans change.",
  },
  {
    question: "What if my visa timing affects enrollment?",
    answer:
      "Write to the university with the dates in your offer and ask which steps you can complete remotely. Request its latest permitted arrival date and ask about deferral options. For visa status and procedures, use the responsible authority’s official contact channel.",
  },
  {
    question: "What can I prepare for my first day in Germany?",
    answer:
      "Confirm where and when to collect your keys, save an offline route from the station and check the opening hours of the university’s international office. Keep your accommodation address and a contact number accessible if your journey is delayed.",
  },
];

export default function FAQ() {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().trim().split(/\s+/);
  const results = questions.filter(({ question, answer }) => {
    const text = (question + " " + answer).toLowerCase();
    return words.every((word) => text.includes(word));
  });
  return (
    <section id="faq" className="bg-soft bg-faq py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[.7fr_1.3fr] lg:px-8">
        <div className="reveal self-start lg:sticky lg:top-28">
          <p className="section-label">Frequently asked questions</p>
          <h2 className="section-title">Planning your application</h2>
          <p className="mt-6 leading-8 text-body">
            Have a question specific to your background? Message our Germany
            team for a personal response.
          </p>
          <a
            className="mt-7 inline-flex rounded-xl bg-[#087a42] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#075933]"
            href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20have%20a%20question%20about%20studying%20in%20Germany."
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
            Ask on WhatsApp
          </a>
        </div>
        <div className="min-w-0 space-y-3">
          <label className="flex items-center gap-3 rounded-2xl border bg-surface px-5 focus-within:ring-2 focus-within:ring-action">
            <Search
              aria-hidden="true"
              className="size-5 shrink-0 text-action"
            />
            <input
              type="search"
              aria-label="Search questions and answers"
              placeholder="Search for APS, visas, costs…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent py-4 text-ink placeholder:text-muted focus-visible:outline-none"
            />
          </label>
          <div className="flex items-center justify-between px-1 py-1 text-sm font-semibold text-muted">
            <span role="status">
              {results.length} {results.length === 1 ? "question" : "questions"}
            </span>
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-action hover:underline"
              >
                Clear search
              </button>
            )}
          </div>
          {!results.length && (
            <p className="rounded-xl border bg-surface p-6">
              No matches. Try a shorter keyword like “visa” or “intake”.
            </p>
          )}
          {results.map(({ question, answer }) => (
            <details
              key={question}
              className="group overflow-hidden rounded-[15px] border border-line bg-surface"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-6 py-[22px] text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                {question}
                <span className="grid size-[30px] shrink-0 place-items-center rounded-full bg-soft transition-transform duration-200 group-open:rotate-180">
                  <ChevronDown className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="px-6 pb-[22px] text-sm leading-[1.75] text-muted">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
