interface Article {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
  url: string;
}

const articles: Article[] = [
  {
    title: "From Chatbots to Browser Agents: Building Hunterr",
    excerpt:
      "How I built a multi-agent AI system that moves past chat — one that understands a high-level goal, reasons through a live webpage, and actually gets the job done with visual coordinates and self-healing routers.",
    date: "Jul 2026",
    readTime: "6 min read",
    tag: "AI & AGENTS",
    url: "https://medium.com/@tushalpandey/from-chatbots-to-browser-agents-building-hunterr-d33d23266d97",
  },
  {
    title: "The Placement Game Has Changed. Most People Haven’t Noticed",
    excerpt:
      "From skills-based hiring to strategic outplacement, the rules of getting hired — and letting people go — have quietly rewritten themselves. A grounded perspective on what’s actually working in 2026.",
    date: "May 2026",
    readTime: "5 min read",
    tag: "CAREER & SKILLS",
    url: "https://medium.com/@tushalpandey/the-job-placement-game-has-changed-most-people-havent-noticed-e8123e5c715a",
  },
  {
    title: "5 CSS Mistakes Every Beginner Makes (And How to Fix Them)",
    excerpt:
      "A visual, practical guide to mastering Flexbox properties, layout structure traps, responsive scaling, and avoiding anti-patterns so you never struggle with web layouts again.",
    date: "Feb 2026",
    readTime: "4 min read",
    tag: "FRONTEND & CSS",
    url: "https://medium.com/@tushalpandey/5-css-mistakes-every-beginner-makes-and-how-to-fix-them-0dd1063e7659",
  },
  {
    title: "From Tutorial Hell to Building Real Projects",
    excerpt:
      "Breaking free from the comfort trap of 10-hour video courses. How to embrace the blank IDE, navigate stack traces, and build true engineering confidence through independent execution.",
    date: "Dec 2025",
    readTime: "5 min read",
    tag: "ENGINEERING MINDSET",
    url: "https://medium.com/@tushalpandey/from-tutorial-hell-to-building-real-projects-1a29da0da735",
  },
];


export default function Blog() {
  const [lead, ...more] = articles;
  return (
    <section id="blog" className="quiet-section journal" aria-labelledby="writing-title">
      <header><h2 id="writing-title">Writing</h2><a target="_blank" rel="noopener noreferrer" href="https://medium.com/@tushalpandey">All on Medium ↗</a></header>
      <a target="_blank" rel="noopener noreferrer" className="journal-lead" href={lead.url}>
        <img src="/ruins-1536.jpg" srcSet="/ruins-768.jpg 768w, /ruins-1536.jpg 1536w" sizes="(max-width: 760px) 90vw, 50vw" alt="" loading="lazy" />
        <div><small>{lead.date} · {lead.readTime}</small><h3>{lead.title}</h3><p>{lead.excerpt}</p><span>Read essay ↗</span></div>
      </a>
      {more.map(article => (
        <article className="journal-row" key={article.url}>
          <small>{article.date}</small><div><h3><a target="_blank" rel="noopener noreferrer" href={article.url}>{article.title} ↗</a></h3>
          <details><summary>Summary</summary><p>{article.excerpt}</p></details></div><small>{article.readTime}</small>
        </article>
      ))}
    </section>
  );
}
