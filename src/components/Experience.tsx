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
    period: "Aug 2026 — Present",
    company: "Freelance",
    type: "Self-employed",
    description: "I built a web portal for a private practice where patients and doctors can schedule consultations and track medical records.",
    project: {
      title: "Private Practice & Patient Care Portal",
      description:
        "I built separate workspaces for patients and physicians and connected both to the scheduling and medical record systems.",
    },
    highlights: ["Patient & Doctor Portals", "Consultation Scheduling", "React & TypeScript", "Full-stack integration"],
  },
  {
    period: "Jun 2024 — Aug 2024",
    company: "Metacrafters",
    type: "Internship",
    description:
      "I deployed smart contracts and built web interfaces that read and write data on the blockchain.",
    highlights: ["Solidity & EVM", "Web3.js & Ethers.js", "DApp frontend"],
  },
];

export default function Experience() {
  return <section className="quiet-section" id="experience"><h2>Experience</h2>
    {experience.map(role => <article className="record" key={role.company}>
      <div><small>{role.period}</small><h3>{role.company}</h3><p>{role.type}</p></div>
      <div><p>{role.description}</p><details><summary>Project and tools</summary>
        {role.project && <><h4>{role.project.title}</h4><p>{role.project.description}</p></>}
        <p>{role.highlights.join(" · ")}</p>
      </details></div>
    </article>)}
  </section>;
}
