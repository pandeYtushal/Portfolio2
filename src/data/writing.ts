export type WritingCategory = "ai" | "frontend" | "career";

export interface Article {
  id: string;
  title: string;
  shortTitle: string;
  shortDesc: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
  category: WritingCategory;
  url: string;
}

export const MEDIUM_URL = "https://medium.com/@tushalpandey";

export const WRITING_DATA: Article[] = [
  {
    id: "building-hunterr",
    title: "From Chatbots to Browser Agents: Building Hunterr",
    shortTitle: "Building Hunterr",
    shortDesc: "Browser agent loops.",
    excerpt:
      "How I built a multi-agent AI system that moves past chat — one that understands a high-level goal, reasons through a live webpage, and actually gets the job done with visual coordinates and self-healing routers.",
    date: "Jul 2026",
    readTime: "6 min read",
    tag: "AI & Agents",
    category: "ai",
    url: "https://medium.com/@tushalpandey/from-chatbots-to-browser-agents-building-hunterr-d33d23266d97",
  },
  {
    id: "placement-game",
    title: "The Placement Game Has Changed. Most People Haven’t Noticed",
    shortTitle: "Placement Game",
    shortDesc: "Skills-first hiring.",
    excerpt:
      "From skills-based hiring to strategic outplacement, the rules of getting hired — and letting people go — have quietly rewritten themselves. A grounded perspective on what’s actually working in 2026.",
    date: "May 2026",
    readTime: "5 min read",
    tag: "Career & Skills",
    category: "career",
    url: "https://medium.com/@tushalpandey/the-job-placement-game-has-changed-most-people-havent-noticed-e8123e5c715a",
  },
  {
    id: "css-mistakes",
    title: "5 CSS Mistakes Every Beginner Makes (And How to Fix Them)",
    shortTitle: "5 CSS Mistakes",
    shortDesc: "Layout traps & fixes.",
    excerpt:
      "A visual, practical guide to mastering Flexbox properties, layout structure traps, responsive scaling, and avoiding anti-patterns so you never struggle with web layouts again.",
    date: "Feb 2026",
    readTime: "4 min read",
    tag: "Frontend & CSS",
    category: "frontend",
    url: "https://medium.com/@tushalpandey/5-css-mistakes-every-beginner-makes-and-how-to-fix-them-0dd1063e7659",
  },
  {
    id: "tutorial-hell",
    title: "From Tutorial Hell to Building Real Projects",
    shortTitle: "Tutorial Hell",
    shortDesc: "Shipping real projects.",
    excerpt:
      "Breaking free from the comfort trap of 10-hour video courses. How to embrace the blank IDE, navigate stack traces, and build true engineering confidence through independent execution.",
    date: "Dec 2025",
    readTime: "5 min read",
    tag: "Engineering Mindset",
    category: "career",
    url: "https://medium.com/@tushalpandey/from-tutorial-hell-to-building-real-projects-1a29da0da735",
  },
];
