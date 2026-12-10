import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { BASE_URL, useSEO } from "../hooks/useSEO";

const documentUrl = "https://drive.google.com/file/d/1YwOMTkVn22zcwVhdmSBUfm1ufE45nggO";
export default function ResumePage() {
  useSEO({ title: "Curriculum Vitae — Tushal Anand", description: "Tushal Anand’s software engineering experience, education and skills.", canonical: BASE_URL + "/resume", ogType: "profile" });
  return <><Navbar /><main id="main-content" className="quiet-section cv-page">
    <Link target="_blank" rel="noopener noreferrer" className="cv-back" to="/">← Back to home</Link>
    <h1>Resume</h1><a href={documentUrl + "/view"} target="_blank" rel="noopener noreferrer">Open original document ↗</a>
    <iframe src={documentUrl + "/preview"} title="Tushal Anand’s resume" allowFullScreen />
  </main></>;
}
