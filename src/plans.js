import { guidePlans } from "./guidePlans";
export const plans = {
  ...guidePlans,
  "": {
    label: "Your first week of planning",
    title: "From a blank page to a shortlist.",
    intro:
      "Start with a question you would enjoy spending a semester on. A student who wants to design quieter trains, for example, might explore mechanical engineering, acoustics and transport systems.",
    notes: [
      [
        "Follow the question into the classroom",
        "Open the module handbook for each course. Look for a lab, project or thesis topic that lets you work on your question. For the train example, a vibration testing lab might be a better fit than a degree with transport in its title.",
      ],
      [
        "Test one option against your background",
        "Take your favourite course and match each entry requirement to a document you already have. Circle anything you cannot show yet. It’s easier to ask the admissions team about one missing subject than to ask whether your whole profile is good enough.",
      ],
      [
        "Put the next decision on a calendar",
        "Choose the intake you could realistically join. Add the first application deadline, the day you expect any outstanding results and a date to review your options. If those dates conflict, look for a later start before paying application fees.",
      ],
    ],
    link: ["study-in-germany", "Build an application timeline"],
  },
  about: {
    label: "How we compare courses",
    title: "What makes a recommendation useful?",
    intro:
      "Imagine a mechanical engineering graduate who wants to work in renewable energy. Two courses look promising, but the student has only studied a little electrical engineering. Here’s how we would approach that choice.",
    notes: [
      [
        "Start with the work you want to do",
        "Designing a wind turbine blade and modelling a power grid involve different skills. We would ask which project appeals to you, what you enjoyed in your degree and where you want more training. Your answers shape the search terms we use together.",
      ],
      [
        "Make the academic fit visible",
        "We would lay the two course handbooks beside your transcript. A materials lab might help explain your preparation for blade design. A requirement in electrical circuits would need its own evidence. We would flag any uncertain match for the university to assess.",
      ],
      [
        "Explain the trade-offs",
        "A course with your ideal lab might start later or be based in a more expensive city. We would discuss whether waiting, changing location or broadening the subject works for you. You decide which compromises you can live with.",
      ],
    ],
    link: ["services", "See where we can help"],
  },
  services: {
    label: "Application workshop",
    title: "What happens in a document review?",
    intro:
      "A strong application lets a reader follow your interests from a course you studied to a project you completed and the skills you hope to develop next. Try this review on one project before your consultation.",
    notes: [
      [
        "Give a CV entry more detail",
        "“Worked on a solar project” leaves your role unclear. If accurate, try “I compared panel output at three angles and plotted the readings in Python.” Keep the project dates and team size nearby so a reviewer can see how your work fits into the wider effort.",
      ],
      [
        "Connect that experience to the course",
        "In a motivation letter, explain the question the project left open. Perhaps you want to predict performance across seasons. Name a module that would teach you how, and check the current handbook to see whether it is available to your cohort.",
      ],
      [
        "Read the application as one file",
        "Compare the project name, dates and tools across your CV, letter and supporting records. Open the final PDFs on another device and check every page. Save a copy of exactly what you submitted alongside the confirmation from the portal.",
      ],
    ],
    link: ["consultation", "Discuss my application"],
  },
  "study-pathways": {
    label: "Choosing a specialization",
    title: "One project, three directions.",
    intro:
      "Suppose you built a small greenhouse that waters plants automatically. The part you kept working on after the assignment ended can tell you which course handbook to open first.",
    notes: [
      [
        "If you enjoyed building the device",
        "Look at mechatronics and embedded systems. Find modules on sensors, electronics and feedback control. Read a lab description closely. Would you enjoy calibrating a moisture sensor, diagnosing wiring faults and testing the controller on a physical prototype?",
      ],
      [
        "If you enjoyed finding patterns",
        "Search for statistics, time series and data engineering. Check how much mathematics the compulsory modules assume. A useful test project would be to predict tomorrow’s water use from past readings and explain how you handled missing measurements.",
      ],
      [
        "If you enjoyed planning the rollout",
        "Compare industrial engineering and operations management. Look for courses where you can model costs, source components or plan maintenance. Ask whether the capstone lets you evaluate how the design would work across a network of farms.",
      ],
    ],
    link: ["german-public-universities", "Compare university programs"],
  },
  guides: {
    label: "Reading paths",
    title: "Choose a starting point for today.",
    intro:
      "You can use these guides in any order. Pick the decision in front of you and leave the page with one useful document, whether that’s a course comparison, a question for admissions or a working budget.",
    notes: [
      [
        "Still deciding what to study?",
        "Read the guide for your degree level with a real course page open. Copy the entry requirements into a table. Then use the public university guide to compare that course with a second option in a different city.",
      ],
      [
        "Already working on an application?",
        "Use the study timeline to identify the earliest date that matters to you. If you studied in India, open the APS guide and follow its official links to check how verification applies to your qualifications. Add any outstanding document requests to your calendar.",
      ],
      [
        "Holding an offer?",
        "Start with the conditions in the letter and the university’s enrollment instructions. Read the visa and funding guides with those dates in mind. Keep a separate list of questions for the university, the responsible German mission and the funding provider.",
      ],
    ],
    link: ["study-in-germany", "Open the planning guide"],
  },
  faq: {
    label: "Getting a specific answer",
    title: "How to write to admissions.",
    intro:
      "A useful enquiry gives the reader enough context to answer in one reply. Here’s a sample approach for a student waiting for final semester results.",
    notes: [
      [
        "Make the subject line specific",
        "Include the exact degree, semester and topic. For example, “MSc Computer Science, winter intake — pending final transcript” helps the recipient identify the right course. Include your application reference if the office asks for it.",
      ],
      [
        "Describe the timing in plain language",
        "“I have results for seven semesters. My university expects to issue my final transcript in August. The application page lists a July deadline.” Replace these example dates with your own and include a link to the instructions you read.",
      ],
      [
        "Ask for the decision you need",
        "“Can I submit my current transcript and provide the final one later? If so, which document should I upload now, and when is the final version due?” Keep the reply with the course record so you can check it again at submission.",
      ],
    ],
    link: ["guides", "Find official resources by topic"],
  },
  consultation: {
    label: "Before your review",
    title: "Bring a question worth discussing.",
    intro:
      "You can start a conversation even if you haven’t chosen a university. Pick the example that sounds closest to your situation and adapt it to your own background.",
    notes: [
      [
        "When you have several interests",
        "“I liked both programming and electronics in my degree. I enjoyed writing firmware for our final project. What should I look for in an embedded systems course?” Bring a short list of the tasks you personally completed.",
      ],
      [
        "When you have a shortlist",
        "“These two programs cover machine learning, but one asks for more mathematics. Can we compare the requirement with my course descriptions?” Have the official links and your module titles nearby so the conversation can focus on the uncertain subjects.",
      ],
      [
        "When you have a deadline",
        "“My preferred course closes before my next exam results come out. Which questions should I put to the university, and what can I finish while I wait?” Bring the exact dates and any instructions you’ve already received.",
      ],
    ],
    link: ["faq", "Read common consultation questions"],
  },
};
