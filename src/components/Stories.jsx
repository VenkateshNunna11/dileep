const stories = [
  {
    name: "Govind Nalukurthi",
    initials: "GN",
    admission: "Admitted to TH Georg Agricola",
    intro:
      "Dilip sir helped me secure admission to a public university in Germany and provided complete guidance throughout the process. He gave public universities first preference and genuinely explored opportunities suited to my profile.",
    experience:
      "He explained every step clearly and was always available whenever I had a question or faced an issue. His communication and support made the process easier and gave me confidence. The consultancy fee was also reasonable compared with many others. Most importantly, I found him honest, transparent, supportive and student-focused. I would recommend EuroStep Germany to students looking for honest guidance.",
    border: "border-t-accent-blue",
    avatar: "bg-brand-900 text-white",
  },
  {
    name: "Lahari Prathipati",
    initials: "LP",
    admission: "Admitted to TU Ilmenau",
    intro:
      "Dilip guided me through each stage with clarity and patience, ensuring that every requirement was explained in detail and handled efficiently. His expertise made the complex process feel smooth and stress-free.",
    experience:
      "The admission process service provided through EuroStep Germany was highly professional and well-structured. The combination of personalized support and a reliable framework truly stands out. I would strongly recommend this service to anyone seeking a seamless admission journey.",
    border: "border-t-gold-500",
    avatar: "bg-gold-500 text-brand-900",
  },
  {
    name: "Sandeep Siriparthi",
    initials: "SS",
    admission: "Secured three public university admits",
    intro:
      "With EuroStep Germany’s support, I successfully received three admits from German public universities, which was a huge achievement for me and my family.",
    experience:
      "From the beginning, Dilip Kumar guided me with patience and professionalism. He helped organize my documents and supported me whenever I had questions. I appreciated his involvement, transparency, quick responses and genuine commitment. He did not just focus on applications—he made sure I understood the process and made the right decisions for my profile.",
    border: "border-t-accent-coral",
    avatar: "bg-germany-red text-white",
  },
];

export default function Stories() {
  return (
    <section id="stories" className="py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center reveal">
          <p className="section-label justify-center">Student experiences</p>
          <h2 className="section-title">
            Guidance remembered long after the application.
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            Real feedback from students supported by EuroStep Germany.
          </p>
        </div>
        <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
          {stories.map(
            ({
              name,
              initials,
              admission,
              intro,
              experience,
              border,
              avatar,
            }) => (
              <article
                key={name}
                className={`reveal rounded-[22px] border border-t-4 border-slate-200 bg-white p-[30px] shadow-[0_14px_40px_rgba(7,29,65,.07)] max-[521px]:px-[21px] max-[521px]:py-[25px] ${border}`}
              >
                <div className="mb-6 grid grid-cols-[auto_1fr_auto] items-center gap-[13px]">
                  <span
                    className={`grid size-12 place-items-center rounded-full font-extrabold ${avatar}`}
                  >
                    {initials}
                  </span>
                  <div>
                    <h3 className="mb-[3px] font-display text-[15px] font-extrabold text-brand-900">
                      {name}
                    </h3>
                    <p className="text-[11px] text-slate-500">{admission}</p>
                  </div>
                  <span
                    className="self-start font-[Georgia,serif] text-[52px] leading-[.8] text-gold-500"
                    aria-hidden="true"
                  >
                    “
                  </span>
                </div>
                <p className="text-[15px] leading-[1.8] text-slate-600">
                  {intro}
                </p>
                <details className="mt-5 border-t border-slate-200 pt-[17px]">
                  <summary className="cursor-pointer text-[13px] font-extrabold text-brand-900">
                    Read complete experience
                  </summary>
                  <div className="mt-3.5 text-[13px] leading-[1.75] text-slate-500">
                    {experience}
                  </div>
                </details>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
