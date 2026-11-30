const skills = [
  {
    "name": "TypeScript",
    "detail": "Type Systems & Safety",
    "projects": [
      "Pulse",
      "Hunter",
      "Melody"
    ]
  },
  {
    "name": "React 19",
    "detail": "Component Architecture",
    "projects": [
      "Pulse",
      "Melody",
      "Civic"
    ]
  },
  {
    "name": "Next.js 15",
    "detail": "Server Components & Edge",
    "projects": [
      "Astronomical"
    ]
  },
  {
    "name": "Python",
    "detail": "Multimodal Vision Loops",
    "projects": [
      "Hunter"
    ]
  },
  {
    "name": "Motion",
    "detail": "Springs & Morphing",
    "projects": [
      "Astronomical",
      "Portfolio"
    ]
  },
  {
    "name": "Tailwind CSS",
    "detail": "Utility Token Systems",
    "projects": [
      "All Systems"
    ]
  },
  {
    "name": "Node.js",
    "detail": "Asynchronous Event Loops",
    "projects": [
      "Melody",
      "Hunter"
    ]
  },
  {
    "name": "PostgreSQL",
    "detail": "Enterprise Relational",
    "projects": [
      "Smart Civic",
      "Pulse"
    ]
  },
  {
    "name": "C",
    "detail": "Deterministic Memory",
    "projects": [
      "Core Systems"
    ]
  },
  {
    "name": "C++",
    "detail": "High-Throughput Logic",
    "projects": [
      "Algorithms"
    ]
  },
  {
    "name": "SQL",
    "detail": "ACID Relational Queries",
    "projects": [
      "Smart Civic"
    ]
  },
  {
    "name": "Firebase",
    "detail": "Edge Sync & Auth Rules",
    "projects": [
      "Smart Civic"
    ]
  },
  {
    "name": "Git",
    "detail": "Atomic Commits & Rebase",
    "projects": [
      "Workflow"
    ]
  },
  {
    "name": "GitHub",
    "detail": "Actions & Automations",
    "projects": [
      "Workflow"
    ]
  },
  {
    "name": "Figma",
    "detail": "Interactive UI Specs",
    "projects": [
      "All Interfaces"
    ]
  },
  {
    "name": "Vercel",
    "detail": "Instant Previews & Edge",
    "projects": [
      "All Deployments"
    ]
  },
  {
    "name": "AWS",
    "detail": "S3 & Serverless Lambda",
    "projects": [
      "Cloud Systems"
    ]
  },
  {
    "name": "JavaScript",
    "detail": "ESNext & Browser Engines",
    "projects": [
      "Core Web"
    ]
  }
];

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
          <dl>{group.names.map(name => {
            const skill = skills.find(item => item.name === name);
            return <div key={name}><dt>{name}</dt><dd>{skill ? skill.detail + " · " + skill.projects.join(", ") : "Pulse for Windows"}</dd></div>;
          })}</dl>
        </details>
      ))}</div>
    </section>
  );
}
