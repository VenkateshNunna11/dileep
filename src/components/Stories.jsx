const stories = [
  {
    name: "Govind Nalukurthi",
    admission: "Admitted to TH Georg Agricola",
    intro:
      "Dilip sir helped me secure admission to a public university in Germany and provided complete guidance throughout the process. He gave public universities first preference and genuinely explored opportunities suited to my profile.",
    experience:
      "He explained every step clearly and was always available whenever I had a question or faced an issue. His communication and support made the process easier and gave me confidence. The consultancy fee was also reasonable compared with many others. Most importantly, I found him honest, transparent, supportive and student-focused. I would recommend EuroStep Germany to students looking for honest guidance.",
    border: "border-t-accent-blue",
  },
  {
    name: "Lahari Prathipati",
    admission: "Admitted to TU Ilmenau",
    intro:
      "Dilip guided me through each stage with clarity and patience, ensuring that every requirement was explained in detail and handled efficiently. His expertise made the complex process feel smooth and stress-free.",
    experience:
      "The admission process service provided through EuroStep Germany was highly professional and well-structured. The combination of personalized support and a reliable framework truly stands out. I would strongly recommend this service to anyone seeking a seamless admission journey.",
    border: "border-t-gold-500",
  },
  {
    name: "Sandeep Siriparthi",
    admission: "Secured three public university admits",
    intro:
      "With EuroStep Germany’s support, I successfully received three admits from German public universities, which was a huge achievement for me and my family.",
    experience:
      "From the beginning, Dilip Kumar guided me with patience and professionalism. He helped organize my documents and supported me whenever I had questions. I appreciated his involvement, transparency, quick responses and genuine commitment. He did not just focus on applications—he made sure I understood the process and made the right decisions for my profile.",
    border: "border-t-accent-coral",
  },
];

export default function Stories() {
  return (
    <section id="stories" className="bg-gradient-to-b from-soft to-canvas py-14 lg:py-20">
      <div className="wrap">
        <div data-intro className="text-center">
          <p className="section-label justify-center">In our students’ words</p>
          <h1 className="section-title text-balance">Student success stories</h1>
        </div>
        <div data-stagger className="mx-auto mt-10 grid max-w-2xl gap-6 lg:mt-14 lg:max-w-none lg:grid-cols-3">
          {stories.map(({ name, admission, intro, experience, border }) => (
            <article
              key={name}
              className={`rounded-2xl border border-t-4 border-line bg-surface p-6 shadow-card sm:p-8 ${border}`}
            >
              <header className="flex items-start justify-between gap-3 border-b pb-5">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-ink">{name}</h2>
                  <p className="mt-1 text-sm leading-6 text-muted">{admission}</p>
                </div>
                <span aria-hidden="true" className="font-display text-6xl leading-none text-gold-500">“</span>
              </header>
              <blockquote className="mt-5 space-y-4 leading-7 text-body">
                <p>{intro}</p>
                <p>{experience}</p>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
