import { useRef, useState } from "react";
import { m } from "motion/react";
import { Moon, Sun, X } from "lucide-react";

const destinations = [
  ["Selected work", "#projects"], ["Experience", "#experience"],
  ["About", "#about"], ["Skills", "#tools"], ["Publications", "#blog"],
  ["Resume", "/resume"], ["Contact", "#contact"],
];

export default function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === "light");

  function toggleTheme() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#10100f" : "#f7f4ec");
    setLight(!light);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch { /* Keep the current session usable when storage is blocked. */ }
  }
  return (
    <header className="quiet-nav">
      <a target="_blank" rel="noopener noreferrer" href="/#home" aria-label="Tushal Anand, home">Tushal Anand</a>
      <button aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Menu <span aria-hidden="true">☰</span></button>
      <dialog ref={dialog} className="menu-sheet" aria-label="Portfolio navigation"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="menu-inner">
          <button autoFocus aria-label="Close menu" onClick={() => dialog.current?.close()}><X size={20} /></button>
          <nav aria-label="Portfolio sections">
            {destinations.map(([name, href], index) => (
              <a target="_blank" rel="noopener noreferrer" key={href} href={href.startsWith("#") ? "/" + href : href} style={{ animationDelay: index * 30 + "ms" }} onClick={() => dialog.current?.close()}>{name}</a>
            ))}
          </nav>
          <m.a target="_blank" rel="noopener noreferrer" href="https://github.com/pandeYtushal">GitHub ↗</m.a>
          <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/tushal-anand18/">LinkedIn ↗</a>
          <button className="theme-switch" type="button" role="switch" aria-label="Light theme" aria-checked={light} onClick={toggleTheme}>
            {light ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
        </div>
      </dialog>
    </header>
  );
}
