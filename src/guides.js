const courses = [
  "Search degree programs on Hochschulkompass",
  "https://www.hochschulkompass.de/en/degree-programmes.html",
];
const applications = [
  "Read the uni-assist application guide",
  "https://www.uni-assist.de/en/how-to-apply/",
];
const visa = [
  "Check the German government’s study visa guidance",
  "https://www.make-it-in-germany.com/en/visa-recognition/visa-types/studying",
];

export const guides = [
  {
    slug: "study-in-germany",
    label: "Study in Germany",
    title: "Study in Germany for Indian Students",
    description:
      "Build an application timeline for studying in Germany, from choosing a degree and intake to checking documents and comparing offers.",
    intro:
      "Start with one course you would genuinely like to take. Use its application requirements to build a timeline, then add other courses to the same plan.",
    steps: [
      [
        "Choose a degree and intake",
        "Write down the subject, preferred teaching language and earliest semester you could start. Check which programs accept new students that semester.",
      ],
      [
        "Work backwards from the deadline",
        "Record each university’s submission date and application portal. Mark anything you need from someone else, such as transcripts, a reference or a language test result. Request those items first.",
      ],
      [
        "Compare the whole offer",
        "For each admission offer, put the acceptance date, enrollment requirements, tuition, semester contribution and likely housing costs side by side. Flag any conditions that still need written confirmation.",
      ],
    ],
    sources: [courses, applications],
  },
  {
    slug: "masters-in-germany",
    label: "Master’s in Germany",
    title: "Master’s in Germany | Course Eligibility and Applications",
    description:
      "Compare master’s programs in Germany against your bachelor’s coursework, language evidence and application requirements.",
    intro:
      "Two master’s programs with similar names can ask for different academic backgrounds. A subject-by-subject comparison can help you decide where to apply.",
    steps: [
      [
        "Map your transcript to the prerequisites",
        "Make three columns for each program. Record the subject requirement, the matching module on your transcript and the evidence you can provide. Keep the university’s original credit units.",
      ],
      [
        "Document less obvious matches",
        "A module called Engineering Mathematics might cover statistics. If the course requires statistics, save the official syllabus and mark the relevant section. Ask admissions how they assess it if the match is unclear.",
      ],
      [
        "Check the submission route",
        "Confirm whether the university uses its own portal, uni-assist or a preliminary review before a separate application. Track each required submission and deadline individually.",
      ],
    ],
    sources: [courses, applications],
  },
  {
    slug: "bachelors-in-germany",
    label: "Bachelor’s in Germany",
    title: "Bachelor’s in Germany | Entry Routes for Indian Students",
    description:
      "Check how your school qualifications, subject choices and language preparation fit a bachelor’s degree in Germany.",
    intro:
      "Your school certificate, subjects and any university study you have completed are a useful starting point for researching undergraduate entry routes.",
    steps: [
      [
        "Check your qualification",
        "Use the uni-assist admission check with the country that issued your certificate. Save the result as a starting point and confirm your route with the university.",
      ],
      [
        "Clarify any preparatory study",
        "Ask whether direct entry is possible for your chosen subject or whether you need a preparatory route such as Studienkolleg. If preparation is required, check its own entrance test, language requirements and application date.",
      ],
      [
        "Plan language evidence",
        "Check which certificates the program accepts and when it needs them. Reserve enough time for results to arrive before the relevant deadline.",
      ],
    ],
    sources: [
      [
        "Check university admission with uni-assist",
        "https://www.uni-assist.de/en/tools/check-university-admission/",
      ],
      courses,
    ],
  },
  {
    slug: "german-public-universities",
    label: "German public universities",
    title: "German Public Universities | How to Build a Shortlist",
    description:
      "Compare German public universities by curriculum, admission criteria, location and total cost before choosing where to apply.",
    intro:
      "A useful shortlist explains why each program fits your goals. Start with a subject search and keep the official course page beside every option.",
    steps: [
      [
        "Check the institution and program",
        "Use Hochschulkompass to find institutions and degree programs. Confirm the institution’s public status and the exact campus on its own website.",
      ],
      [
        "Read the module handbook",
        "Choose two or three modules that match your goals. Check how often they are offered, whether they are compulsory and what language they use. For a practical program, check how placements are arranged.",
      ],
      [
        "Calculate comparable costs",
        "Record program tuition, semester contributions, rent and commuting costs separately. Confirm the fee rules for your degree and applicant category before assuming a public program will fit your budget.",
      ],
    ],
    sources: [courses],
  },
  {
    slug: "aps-certificate-germany",
    label: "APS certificate for Germany",
    title: "APS Certificate for Germany | India Application Checklist",
    description:
      "Find the relevant APS India checklist, organize academic documents and track verification for your Germany study application.",
    intro:
      "APS India verifies academic qualifications issued by Indian institutions. Universities assess admission separately, and the German mission decides visa applications.",
    steps: [
      [
        "Find the correct APS procedure",
        "Use the eligibility quiz and current checklist on APS India. Select the route that matches your academic history and intended degree. Check recent notices for any extra requirements that apply to your subject.",
      ],
      [
        "Reconcile your academic records",
        "Compare names, dates, institution details and semester results across documents. Ask the issuing institution or APS how to handle a discrepancy before sending records.",
      ],
      [
        "Keep a submission record",
        "Follow the official instructions for registration and delivery. Keep your reference number, submission evidence and correspondence together. Use the APS account to check status.",
      ],
    ],
    sources: [
      [
        "Visit APS India for current requirements and checklists",
        "https://aps-india.de/",
      ],
    ],
  },
  {
    slug: "germany-student-visa",
    label: "German student visa",
    title: "German Student Visa | Prepare for Your Application",
    description:
      "Organize your admission letter, funding evidence and study visa paperwork using the current German government guidance.",
    intro:
      "Use the official instructions for your place of residence and study purpose. Your admission letter and intended start date can help you identify the questions to resolve before submission.",
    steps: [
      [
        "Confirm which process applies",
        "Check the German government’s study visa guidance and follow the link to the responsible mission or application portal. Confirm the correct category if your offer includes a preparation course or conditions.",
      ],
      [
        "Build a document tracker",
        "Copy the current official checklist into a table. Record the issuing authority, required format, date received and any remaining action for each item. Check the rules for funding and insurance evidence directly with the mission.",
      ],
      [
        "Check dates against enrollment",
        "Compare the planned arrival date with your university’s enrollment deadline. Ask the university about its procedure for delayed arrival if timing is tight. Only the responsible authorities can confirm an individual case.",
      ],
    ],
    sources: [visa],
  },
  {
    slug: "blocked-account-germany",
    label: "Blocked account for Germany",
    title: "Blocked Account for Germany | Student Funding Checklist",
    description:
      "Questions to ask about proof of funds, blocked account confirmation, fees and access to money when preparing to study in Germany.",
    intro:
      "A blocked account is one way students may demonstrate funding. Check the accepted evidence for your situation before choosing a provider or transferring money.",
    steps: [
      [
        "Verify the current requirement",
        "Consult the German mission responsible for your application. Record the required amount, coverage period and accepted documentation. Check whether your funding arrangement changes what you need to submit.",
      ],
      [
        "Compare providers in writing",
        "Ask about setup costs, ongoing fees, international transfer charges and the time needed for confirmation. Request the refund and closure terms in case your study plans change.",
      ],
      [
        "Plan for arrival",
        "Confirm how to activate access after arrival, which documents are required and when the first payment can be made. Budget separately for any deposit or travel expenses due beforehand.",
      ],
    ],
    sources: [visa],
  },
  {
    slug: "scholarships-in-germany",
    label: "Scholarships in Germany",
    title: "Scholarships in Germany | Find and Compare Funding",
    description:
      "Search for relevant German scholarships, track selection requirements and prepare evidence for your funding application.",
    intro:
      "Start with your degree level, subject and country of origin. Compare the award conditions with your study plans before spending time on a full application.",
    steps: [
      [
        "Check the award conditions",
        "Use the DAAD scholarship database and your university’s funding pages. Read the current call for applications and note the eligible programs, start dates and selection criteria.",
      ],
      [
        "Prepare specific evidence",
        "For each criterion, choose a project, result or responsibility you can describe in detail. Give referees the award description, your CV and the submission deadline.",
      ],
      [
        "Identify any funding gap",
        "List the expenses the award covers and how long the support lasts. Compare that with the full study period, tuition, housing and travel. Keep pending applications separate from confirmed funding.",
      ],
    ],
    sources: [
      [
        "Explore the DAAD scholarship database",
        "https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/",
      ],
    ],
  },
  {
    slug: "success-stories",
    label: "Student success stories",
    title: "Student Success Stories | German University Admissions",
    description:
      "Read how Govind, Lahari and Sandeep approached applications to German universities and what they found helpful along the way.",
    intro:
      "Govind describes how he selected a public university, Lahari explains how she organized her application, and Sandeep shares his experience receiving three offers. Each story reflects an individual outcome.",
  },
];
