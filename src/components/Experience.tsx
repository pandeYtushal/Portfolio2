interface ExperienceItem {
  period: string;
  company: string;
  type: string;
  description: string;
  project?: {
    title: string;
    description: string;
  };
  highlights: string[];
}

const experience: ExperienceItem[] = [
  {
    period: "Jan 2026 — Present",
    company: "Freelance",
    type: "Self-employed",
    description: "Independent engineering for production client applications and specialized platforms.",
    project: {
      title: "Private Practice & Patient Care Portal",
      description:
        "Architected a full-stack clinical practice web platform featuring dedicated patient and physician workspaces, secure consultation scheduling, medical record tracking, and responsive care management workflows.",
    },
    highlights: ["Patient & Doctor Portals", "Consultation Scheduling", "React & TypeScript", "Full-stack integration"],
  },
  {
    period: "Jun 2024 — Aug 2024",
    company: "Metacrafters",
    type: "Internship",
    description:
      "Developed and deployed smart contracts, decentralized frontends, and on-chain data flows during an intensive summer program.",
    highlights: ["Solidity & EVM", "Web3.js & Ethers.js", "DApp frontend"],
  },
];

export default function Experience() {
  return <section className="quiet-section" id="experience"><h2>Experience</h2>
    {experience.map(role => <article className="record" key={role.company}>
      <div><small>{role.period}</small><h3>{role.company}</h3><p>{role.type}</p></div>
      <div><p>{role.description}</p><details><summary>Work details</summary>
        {role.project && <><h4>{role.project.title}</h4><p>{role.project.description}</p></>}
        <p>{role.highlights.join(" · ")}</p>
      </details></div>
    </article>)}
  </section>;
}
