import { useState } from "react";
import { m } from "motion/react";
import { Copy, Check, Plus, Mail, FileText } from "lucide-react";

const email = "tushalanand4@gmail.com";
export default function Contact() {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  async function copy() {
    try { await navigator.clipboard.writeText(email); setFeedback("Email copied"); }
    catch { setFeedback(email); }
  }
  return (
    <section id="contact" className="quiet-section contact-ending">
      <div className="contact-scene"><img className="edition-art" src="/aqueduct-1536.jpg" srcSet="/aqueduct-768.jpg 768w, /aqueduct-1536.jpg 1536w" sizes="90vw" loading="lazy" alt="" /><div className="contact-copy"><h2>Get in <em>touch.</em></h2>
      <m.div layout="position" className="connect-wrap" onKeyDown={event => {
        if (event.key === "Escape") { setOpen(false); event.currentTarget.querySelector("button")?.focus(); }
      }}>
        <button className="connect-trigger" aria-expanded={open} aria-controls="connect-options" onClick={() => setOpen(!open)}>
          Connect <Plus size={20} style={{ transform: open ? "rotate(45deg)" : undefined }} />
        </button>
        <div id="connect-options" hidden={!open}>
          {open && <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="connect-options">
            <a target="_blank" rel="noopener noreferrer" href={"mailto:" + email}><Mail /> Email me</a>
            <button onClick={copy} title="Copy email address">{feedback === "Email copied" ? <Check /> : <Copy />} Copy email</button>
            <a target="_blank" rel="noopener noreferrer" href="/resume"><FileText /> Resume</a>
            <a target="_blank" rel="noopener noreferrer" href="https://github.com/pandeYtushal"><img alt="" src="/github-mark.svg" /> GitHub</a>
            <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/tushal-anand18/"><img alt="" src="/linkedin-mark.svg" /> LinkedIn</a>
            <span role="status">{feedback}</span>
          </m.div>}
        </div>
      </m.div>
      </div></div>
    </section>
  );
}
