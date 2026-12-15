import { useRef, useState } from "react";
import { Moon, Search, Sun, X } from "lucide-react";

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
      <a href="/#home" aria-label="Tushal Anand, home">Tushal Anand</a>
      <button aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Menu <span aria-hidden="true">☰</span></button>
      <dialog ref={dialog} className="menu-sheet" data-lenis-prevent="" aria-label="Portfolio navigation"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="menu-inner">
          <div className="menu-controls">
            <button type="button" aria-haspopup="dialog" onClick={() => {
              dialog.current?.close();
              document.querySelector<HTMLDialogElement>(".command-layer")?.showModal();
            }}><Search size={17} aria-hidden="true" /> Search</button>
            <button autoFocus aria-label="Close menu" onClick={() => dialog.current?.close()}><X size={20} /></button>
          </div>
          <nav aria-label="Portfolio sections">
            {destinations.map(([name, href], index) => (
              <a key={href} href={href.startsWith("#") ? "/" + href : href} style={{ animationDelay: index * 30 + "ms" }} onClick={() => dialog.current?.close()}>{name}</a>
            ))}
          </nav>
          <a target="_blank" rel="noopener noreferrer" href="https://github.com/pandeYtushal">GitHub ↗</a>
          <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/tushal-anand18/">LinkedIn ↗</a>
          <button className="theme-switch" type="button" role="switch" aria-label="Light theme" aria-checked={light} onClick={toggleTheme}>
            {light ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
        </div>
      </dialog>
    </header>
  );
}
