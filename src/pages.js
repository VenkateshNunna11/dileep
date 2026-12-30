import { guides } from "./guides";

export const hrefFor = (slug = "") => (slug ? "/" + slug + "/" : "/");
export const home = {
  slug: "",
  title: "Study in Germany | Public University Admissions",
  description:
    "Plan your studies in Germany with EuroStep Germany. Get guidance on public university applications, APS, scholarships and student visas.",
};
export const germanPhone = "+49 15510866831";
export const germanPhoneNumber = germanPhone.replaceAll(" ", "");
export const whatsapp = (message) =>
  "https://wa.me/916305452339?text=" + encodeURIComponent(message);

export const navLinks = [
  ["", "Home"],
  ["about", "About us"],
  ["services", "Services"],
  ["guides", "Study guides"],
  ["success-stories", "Success stories"],
  ["faq", "FAQs"],
];

const mainPages = [
  {
    slug: "success-stories",
    label: "Student success stories",
    title: "Student Success Stories | German University Admissions",
    description:
      "Read how Govind, Lahari and Sandeep approached applications to German universities and what they found helpful along the way.",
  },
  {
    slug: "about",
    title: "About EuroStep Germany",
    label: "About us",
    heading: "Personal guidance from Germany.",
    description:
      "Meet the approach behind EuroStep Germany. We help students in India choose programs, prepare applications and settle into university life in Germany.",
    image: "germany-students-campus",
  },
  {
    slug: "services",
    title: "Germany Education Consultancy Services",
    label: "Our services",
    heading: "Support at every stage of your application.",
    description:
      "Choose help with a specific task or work with us from your first university shortlist through applications, visa preparation and arrival in Germany.",
    image: "documents",
  },
  {
    slug: "guides",
    title: "Study in Germany Guides and Resources",
    label: "Student resources",
    heading: "Study guides for Germany.",
    description:
      "Find a degree, compare universities and prepare your documents. Each guide includes practical steps and links to the official sources you need.",
    image: "library",
  },
  {
    slug: "study-pathways",
    title: "Study Fields and Specializations in Germany",
    label: "Study pathways",
    heading: "Which subject fits your background?",
    description:
      "Explore six fields of study in Germany. See how your previous courses, practical work and goals can guide your choice of specialization.",
    image: "campus",
  },
  {
    slug: "faq",
    title: "Frequently Asked Questions About Studying in Germany",
    label: "FAQs",
    heading: "Your questions, answered.",
    description:
      "Find answers about eligibility, German university intakes, application documents and what happens after you receive an offer.",
    image: "library",
  },
  {
    slug: "consultation",
    title: "Book a Free Profile Review",
    label: "Consultation",
    heading: "Let’s plan your next step.",
    description:
      "Tell us what you want to study and when you hope to start. Our Germany team will help you identify suitable programs and the documents to prepare.",
    image: "eurostep-consultation",
  },
];

const photos = {
  "study-in-germany": "germany-students-campus",
  "masters-in-germany": "library",
  "bachelors-in-germany": "eurostep-consultation",
  "german-public-universities": "campus",
  "aps-certificate-germany": "documents",
  "germany-student-visa": "arrival",
  "blocked-account-germany": "scholarship-financial-planning",
  "scholarships-in-germany": "heidelberg",
};
export const studyGuides = guides.map((page) => ({
  ...page,
  image: photos[page.slug],
}));
export const pagesBySlug = Object.fromEntries(
  [...mainPages, ...studyGuides].map((page) => [page.slug, page]),
);
