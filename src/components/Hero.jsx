import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import ResponsiveImage from "./ResponsiveImage";

export default function Hero() {
  return (
    <>
      <section
        id="top"
        className="relative overflow-hidden bg-hero py-16 lg:py-24"
      >
        <div className="bg-[radial-gradient(rgba(11,43,93,.16)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:linear-gradient(90deg,#000,transparent_72%)] absolute inset-0 opacity-40"></div>
        <div className="absolute -right-44 -top-48 h-[520px] w-[520px] rounded-full bg-gold-100/60 blur-3xl"></div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div className="reveal">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-gold-500/25 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-gold-600 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-germany-red"></span>
              Germany education specialists
            </div>
            <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[1.05] tracking-[-.05em] text-brand-900 sm:text-6xl lg:text-[70px]">
              Study in Germany with a strategy built for{" "}
              <span className="relative z-0 min-[521px]:whitespace-nowrap after:absolute after:inset-x-0 after:bottom-1 after:-z-10 after:h-2.5 after:-rotate-1 after:bg-gold-400/[.66]">
                your profile.
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              EuroStep Germany provides honest, personal and end-to-end
              consultation for public university admissions. We help you
              understand your options, strengthen your application and move
              forward with clarity.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                className="inline-flex min-h-14 items-center justify-center rounded-xl bg-brand-900 px-7 text-sm font-bold text-white shadow-xl shadow-brand-900/20 transition hover:-translate-y-0.5 hover:bg-brand-800"
                href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20want%20to%20study%20in%20Germany.%20Please%20evaluate%20my%20profile."
                target="_blank"
                rel="noopener noreferrer"
              >
                Get a free profile evaluation
                <ArrowUpRight className="ml-3 h-4 w-4" aria-hidden="true" />
              </a>
              <a
                className="inline-flex min-h-14 items-center justify-center rounded-xl border border-slate-300 bg-white px-7 text-sm font-bold text-brand-900 transition hover:border-gold-500 hover:bg-gold-50"
                href="#results"
              >
                Explore student results{" "}
                <ArrowDown className="ml-3 h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-9 grid max-w-2xl grid-cols-1 gap-3 text-sm font-semibold text-slate-600 sm:grid-cols-3">
              {[
                "Public universities first",
                "Profile-based planning",
                "Support from Germany",
              ].map((benefit) => (
                <p key={benefit} className="flex items-center gap-2">
                  <span className="inline-grid size-[22px] place-items-center rounded-full bg-[#e7f8ef] text-[#178d49]">
                    <Check
                      className="size-[13px] stroke-[3]"
                      aria-hidden="true"
                    />
                  </span>
                  {benefit}
                </p>
              ))}
            </div>
          </div>
          <div className="relative reveal">
            <div className="relative ml-auto max-w-[560px] overflow-hidden rounded-[32px] border-[10px] border-white bg-white shadow-soft">
              <ResponsiveImage
                name="germany-students-campus"
                sizes="(min-width: 1280px) 531px, (min-width: 1024px) 43vw, (min-width: 640px) 540px, 92vw"
                priority
                className="h-[520px] w-full object-cover"
                alt="International students walking together on a German university campus"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950 via-brand-950/55 to-transparent px-7 pb-16 pt-24 text-white">
                <p className="mb-1 font-display text-xl font-bold">
                  Your Germany plan starts with clarity.
                </p>
                <p className="mb-0 text-sm text-white/75">
                  Profile review · Program strategy · Application roadmap
                </p>
              </div>
              <div className="absolute right-0 top-10 grid w-2 overflow-hidden">
                <span className="h-11 bg-black"></span>
                <span className="h-11 bg-germany-red"></span>
                <span className="h-11 bg-germany-yellow"></span>
              </div>
            </div>
            <div className="absolute -left-3 top-12 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-card backdrop-blur sm:-left-10">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-100 font-display text-xs font-extrabold text-brand-900">
                  DE
                </span>
                <p className="mb-0 text-xs leading-5">
                  <strong className="block text-sm text-brand-900">
                    Germany-based guidance
                  </strong>
                  Practical support at every stage
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 right-2 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-card sm:right-8">
              <p className="mb-0 text-xs text-slate-500">
                <strong className="mb-1 block font-display text-lg text-brand-900">
                  Public university focus
                </strong>
                Options selected for long-term value
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-7">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="px-3 py-3 text-center">
            <strong className="block font-display text-base text-brand-900">
              Profile-first
            </strong>
            <span className="text-xs text-slate-500">admission planning</span>
          </div>
          <div className="px-3 py-3 text-center">
            <strong className="block font-display text-base text-brand-900">
              Transparent
            </strong>
            <span className="text-xs text-slate-500">recommendations</span>
          </div>
          <div className="px-3 py-3 text-center">
            <strong className="block font-display text-base text-brand-900">
              End-to-end
            </strong>
            <span className="text-xs text-slate-500">application support</span>
          </div>
          <div className="px-3 py-3 text-center">
            <strong className="block font-display text-base text-brand-900">
              Student-focused
            </strong>
            <span className="text-xs text-slate-500">personal guidance</span>
          </div>
        </div>
      </section>
    </>
  );
}
