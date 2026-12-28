import { MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-brand-900 px-7 py-14 text-white shadow-soft sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16 reveal">
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border-[55px] border-gold-500/10"></div>
          <div className="relative max-w-3xl">
            <p className="section-label text-gold-400">
              Start with an honest conversation
            </p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-.04em] sm:text-5xl">
              Your Germany study plan deserves expert attention.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/65">
              Speak with our team about your profile, preferred course and
              target intake. We will help you understand the right next step.
            </p>
          </div>
          <a
            className="relative mt-8 inline-flex min-h-14 shrink-0 items-center justify-center rounded-xl bg-[#1eaa59] px-7 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#178d49] lg:mt-0"
            href="https://wa.me/916305452339?text=Hello%20EuroStep%20Germany%2C%20I%20would%20like%20to%20start%20my%20Germany%20study%20consultation."
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="mr-3 h-4 w-4" aria-hidden="true" />
            Message Germany team
          </a>
        </div>
      </div>
    </section>
  );
}
