type Project = {
  name: string;
  summary: string;
  technologies: readonly string[];
  source?: string;
  demo?: string;
};

export const contact = {
  email: "thendrixejegi@gmail.com",
  linkedin: "https://www.linkedin.com/in/hendrixabugewaejegi/",
  github: "https://github.com/hendrixejegi",
};

export const quizpop: Project = {
  name: "QuizPop",
  summary: "A live quiz platform with real-time rankings, score updates, and answer feedback.",
  technologies: ["React", "FastAPI"],
  source: "https://github.com/hendrixejegi/quiz-app",

};

export const supportingProjects: Project[] = [
  {
    name: "QueueUp",
    summary: "A responsive ticket management prototype that takes users from simulated sign-in to creating, updating, and organizing tickets.",
    technologies: ["React", "JavaScript"],
    source: "https://github.com/hendrixejegi/hng-2-ticket-app/tree/main/react",
    demo: "https://hng-2-ticket-app.vercel.app/",
  },
  {
    name: "Browser Extension Manager",
    summary: "A browser extension management UI with status filters, toggles, removal, and light and dark themes, built with vanilla JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    source: "https://github.com/hendrixejegi/browser-extension-manager-ui",

  },
];

export const quizpopStory = [
  {
    title: "The quiz flow",
    text: "A host creates a quiz, participants answer questions in a live session, and the leaderboard updates as scores change. At the end, participants can see their final standing and review their answers.",
  },
  {
    title: "What I built",
    text: "I developed the leaderboard and scoring interfaces, including participant rankings, movement in the standings, points earned, and answer feedback. I also contributed reusable React components and responsive layouts for the light and dark themes.",
  },
  {
    title: "What participants saw",
    text: "I connected frontend components to FastAPI endpoints and live updates so participants could see quiz progress and standings during play. The scoring and answer review views carried that information into the final results.",
  },
];

export const skills = [
  { group: "Interfaces", items: "React, Next.js, HTML, CSS, Tailwind CSS" },
  { group: "Application logic", items: "TypeScript, JavaScript, React Context" },
  { group: "API integration", items: "REST APIs, React Query, Axios, Fetch" },
];

export const education = [
  { name: "University of the People", detail: "Bachelor’s degree in Computer Science", dates: "Nov 2026 – Present" },
  { name: "Learn2Earn Nigeria", detail: "AI-Native Fullstack Engineering Programme", dates: "Jul 2026 – Present" },
  { name: "TS Academy", detail: "Backend development bootcamp", dates: "Nov 2025 – Apr 2026" },
  { name: "AltSchool Africa", detail: "Diploma in Frontend Engineering", dates: "Jul 2024 – Jun 2025" },
];
