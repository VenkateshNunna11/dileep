import { useRef, useState } from "react";
import ResponsiveImage from "./ResponsiveImage";
import { ArrowUpRight, X } from "lucide-react";

const results = [
  {
    name: "Govind Nalukurthi",
    image: "govind-admission",
    alt: "Govind's admission at Technische Hochschule Georg Agricola",
    summary: "TH Georg Agricola · CGPA 8.11",
    action: "View achievement",
    featured: false,
  },
  {
    name: "Sandeep Siriparthi",
    image: "sandeep-admission",
    alt: "Sandeep's three public university admits",
    summary: "Three German public university admits · CGPA 7.94",
    action: "View achievements",
    featured: true,
  },
  {
    name: "Lahari Prathipati",
    image: "lahari-admission",
    alt: "Lahari's admission at Technische Universität Ilmenau",
    summary: "TU Ilmenau · CGPA 8.3",
    action: "View achievement",
    featured: false,
  },
];

export default function Results() {
  const dialogRef = useRef(null);
  const [selected, setSelected] = useState(null);
  function showResult(result) {
    setSelected(result);
    dialogRef.current.showModal();
  }
  return (
    <section
      id="results"
      className="overflow-hidden bg-brand-950 bg-results py-24 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end reveal">
          <div className="max-w-3xl">
            <p className="section-label text-gold-400">
              Student admission results
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-.04em] sm:text-5xl">
              Achievements built through planning and persistence.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/65">
            Select any result to view the complete admission artwork and
            university details.
          </p>
        </div>
        <div className="mt-14 grid items-center gap-6 md:grid-cols-3">
          {results.map((result) => (
            <button
              key={result.name}
              type="button"
              className={`
                group reveal relative block h-[520px] w-full overflow-hidden rounded-[20px] border
                border-white/[.16] bg-brand-800 text-left shadow-[0_28px_60px_rgba(0,0,0,.2)]
                hover:-translate-y-[7px] hover:border-gold-400 min-[521px]:max-md:h-[570px]
                ${result.featured ? "md:h-[580px]" : ""}
              `}
              onClick={() => showResult(result)}
            >
              <ResponsiveImage
                admission
                sizes="(min-width: 1280px) 390px, (min-width: 768px) 31vw, 92vw"
                className="size-full object-cover object-top transition-transform duration-[350ms] group-hover:scale-[1.025]"
                name={result.image}
                alt={result.alt}
              />
              <span className="absolute inset-x-0 bottom-0 grid bg-gradient-to-t from-brand-950/[.96] to-transparent p-6 pt-[78px]">
                <b className="font-display text-[18px]">{result.name}</b>
                <small className="mt-[3px] text-[12px] text-white/[.72]">
                  {result.summary}
                </small>
                <span className="mt-2.5 inline-flex items-center gap-[7px] text-[12px] font-extrabold text-gold-400">
                  {result.action}{" "}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialogRef}
        id="image-modal"
        className="max-h-[92vh] w-[min(660px,calc(100%-34px))] overflow-visible border-0 bg-transparent p-0 text-white backdrop:bg-[#020c1d]/90 backdrop:backdrop-blur max-[521px]:w-[calc(100%-26px)]"
        aria-label="Student admission achievement"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setSelected(null)}
      >
        <button
          className="absolute -right-3.5 -top-[17px] z-[2] grid size-10 place-items-center rounded-full bg-white text-brand-900 shadow-[0_8px_20px_rgba(0,0,0,.25)]"
          type="button"
          aria-label="Close image"
          onClick={() => dialogRef.current.close()}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        {selected && (
          <>
            <img
              className="mx-auto max-h-[85vh] w-auto rounded-xl shadow-[0_30px_90px_rgba(0,0,0,.5)]"
              src={
                import.meta.env.BASE_URL +
                "media/" +
                selected.image +
                "-1079.webp"
              }
              width="1079"
              height="1439"
              alt={selected.alt}
            />
            <p className="mt-2.5 text-center font-bold">{selected.name}</p>
          </>
        )}
      </dialog>
    </section>
  );
}
