const skills: Record<string, string> = {
  "TypeScript": "Type safety",
  "React 19": "Component design",
  "Next.js 15": "Server components",
  "Python": "Computer vision",
  "Motion": "Animation",
  "Tailwind CSS": "Responsive layouts",
  "Node.js": "Asynchronous tasks",
  "PostgreSQL": "Relational data",
  "C": "Memory management",
  "C++": "Data structures",
  "SQL": "Database queries",
  "Firebase": "Authentication and sync",
  "Git": "Branching and rebasing",
  "GitHub": "GitHub Actions",
  "Figma": "Interface prototypes",
  "Vercel": "Preview deployments",
  "AWS": "S3 and Lambda",
  "JavaScript": "Browser APIs",
};

const groups = [
  { title: "Languages", names: ["C", "C++", "TypeScript", "JavaScript", "Python", "SQL"] },
  { title: "Interfaces", names: ["React 19", "Next.js 15", "Motion", "Tailwind CSS", "Figma"] },
  { title: "Data & delivery", names: ["Node.js", "PostgreSQL", "Firebase", "Git", "GitHub", "Vercel", "AWS"] },
];

export default function StackMarquee() {
  return (
    <section id="tools" className="quiet-section skills-index" aria-labelledby="skills-title">
      <h2 id="skills-title">Technical<br /><em>skills.</em></h2>
      <div>{groups.map(group => (
        <details className="skill-group" key={group.title}>
          <summary>
            <span>{group.title}</span>
            <span className="skill-names">{group.names.join(" · ")}</span>
          </summary>
          <dl>{group.names.map(name => (
            <div key={name}><dt>{name}</dt><dd>{skills[name]}</dd></div>
          ))}</dl>
        </details>
      ))}</div>
    </section>
  );
}
