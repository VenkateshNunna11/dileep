import { Link } from "react-router";
import { ArrowUp, Mail, Phone, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { germanPhone, germanPhoneNumber, hrefFor, navLinks, whatsapp } from "../pages";

const chat = whatsapp(
  "Hello EuroStep Germany, I would like to discuss studying in Germany.",
);
function Links({ title, links }) {
  return (
    <div>
      <h2 className="mb-5 font-bold text-white">{title}</h2>
      <ul className="space-y-3">
        {links.map(([slug, label]) => (
          <li key={slug}>
            <Link className="hover:text-gold-400" to={hrefFor(slug)}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer({ year }) {
  return (
    <footer className="bg-brand-950 text-[15px] text-white/75">
      <div className="wrap grid grid-cols-2 gap-x-5 gap-y-9 py-14 lg:grid-cols-[1.2fr_.7fr_1fr_1fr] lg:py-16">
        <div className="col-span-2 lg:col-span-1">
          <Logo footer />
          <p className="mt-5 max-w-xs leading-7">
            Personal guidance for students applying to German universities from
            India.
          </p>
          <a
            className="mt-5 inline-flex font-semibold text-gold-400 hover:underline"
            href="https://www.instagram.com/euro_step_germany"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram ↗
          </a>
        </div>
        <Links
          title="Explore"
          links={[...navLinks.slice(1), ["consultation", "Consultation"]]}
        />
        <Links
          title="Study in Germany"
          links={[
            ["bachelors-in-germany", "Bachelor’s degrees"],
            ["masters-in-germany", "Master’s degrees"],
            ["study-pathways", "Study fields"],
            ["german-public-universities", "Public universities"],
            ["scholarships-in-germany", "Scholarships"],
          ]}
        />
        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-5 font-bold text-white">Contact us</h2>
          <a
            className="mb-4 flex items-center gap-2 hover:text-gold-400"
            href={"tel:" + germanPhoneNumber}
          >
            <Phone className="size-4" />
            {germanPhone}
          </a>
          <a
            className="mb-4 flex items-center gap-2 hover:text-gold-400"
            href={chat}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="size-4" />
            +91 63054 52339
          </a>
          <a
            className="flex items-center gap-2 break-all hover:text-gold-400"
            href="mailto:infoeurostepgermany@gmail.com"
          >
            <Mail className="size-4 shrink-0" />
            infoeurostepgermany@gmail.com
          </a>
        </div>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-4 border-t border-white/15 py-6 text-sm">
          <p>© {year} EuroStep Germany. All rights reserved.</p>
          <a
            className="inline-flex items-center gap-2 hover:text-gold-400"
            href="#top"
          >
            Back to top <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
