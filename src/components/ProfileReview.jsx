import { useState } from "react";
import { MessageCircle, Mail, Phone } from "lucide-react";
import { germanPhone, germanPhoneNumber, whatsapp } from "../pages";

export default function ProfileReview() {
  const [degree, setDegree] = useState("Master’s");
  const [course, setCourse] = useState("");
  const [intake, setIntake] = useState("Not decided");
  const message =
    "Hello EuroStep Germany, I’d like to arrange a free profile review.\nDegree: " +
    degree +
    "\nField: " +
    (course.trim() || "Open to suggestions") +
    "\nIntake: " +
    intake;
  const field =
    "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3.5 font-normal text-ink focus:border-brand-600";
  return (
    <section
      id="review"
      className="wrap grid items-start gap-10 py-16 lg:grid-cols-[.9fr_1.1fr] lg:gap-20"
    >
      <div>
        <p className="section-label">Free profile review</p>
        <h2 className="section-title">Start a conversation.</h2>
        <p className="mt-5 leading-7 text-body">
          Choose your preferences to prepare a WhatsApp message. You can edit it
          before sending. Our team will reply to arrange a time.
        </p>
        <div className="mt-7 flex flex-col items-start gap-4 text-sm font-semibold text-action sm:text-base">
          <a
            className="inline-flex items-center gap-3 hover:underline"
            href={"tel:" + germanPhoneNumber}
          >
            <Phone className="size-5" />
            {germanPhone}
          </a>
          <a
            className="inline-flex items-center gap-3 break-all hover:underline"
            href="mailto:infoeurostepgermany@gmail.com"
          >
            <Mail className="size-5 shrink-0" />
            infoeurostepgermany@gmail.com
          </a>
        </div>
      </div>
      <fieldset className="min-w-0 space-y-5 rounded-3xl border border-line bg-surface p-6 font-semibold text-ink shadow-card sm:p-9">
        <legend className="sr-only">Study preferences</legend>
        <label className="block">
          Degree level
          <select
            className={field}
            value={degree}
            onChange={(e) => setDegree(e.target.value)}
          >
            {[
              "Bachelor’s",
              "Master’s",
              "Foundation course",
              "Still exploring",
            ].map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label className="block">
          Preferred field of study
          <input
            className={field}
            placeholder="e.g. Mechanical engineering"
            maxLength={120}
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
        </label>
        <label className="block">
          Target intake
          <select
            className={field}
            value={intake}
            onChange={(e) => setIntake(e.target.value)}
          >
            {["Not decided", "Summer semester", "Winter semester"].map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <a
          className="btn-primary w-full"
          href={whatsapp(message)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="size-5" />
          Continue on WhatsApp
        </a>
      </fieldset>
    </section>
  );
}
