import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section id="home" className="portfolio-cover" aria-labelledby="cover-name">
      <div className="cover-copy">
        <div className="cover-scene">
          <div className="cover-title"><p className="cover-role">Software engineer · India</p>
        <h1 id="cover-name">Tushal <em>Anand</em></h1></div>
        {/* React 18 forwards the lowercase image priority attribute to the browser. */}
        <img className="cover-art" src="/colonnade-1600.jpg" srcSet="/colonnade-800.jpg 800w, /colonnade-1600.jpg 1600w" sizes="94vw" alt="" {...{ fetchpriority: 'high' }} />
        <div className="cover-caption">
          <p className="cover-intro">I build React and TypeScript web apps and Windows tools like Pulse. I’m open to software engineering roles.</p>
          <nav aria-label="Explore my portfolio" className="cover-links">
            <a target="_blank" rel="noopener noreferrer" href="#projects">View work</a>
            <Link target="_blank" rel="noopener noreferrer" to="/resume">View resume</Link>
          </nav>
          </div>
        </div>
      </div>
    </section>
  );
}



