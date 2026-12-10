import { useEffect, useRef, useState } from "react";
import { PROJECTS_DATA } from "../data/projects";

const commands = [
  { label: "Selected work", path: "/#projects" },
  { label: "Experience", path: "/#experience" },
  { label: "Technical skills", path: "/#tools" },
  { label: "About", path: "/#about" },
  { label: "Publications", path: "/#blog" },
  { label: "Contact", path: "/#contact" },
  { label: "Resume", path: "/resume" },
  ...PROJECTS_DATA.map(project => ({ label: project.title, path: "/project/" + project.id })),
];

export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const results = commands.filter(({ label, path }) =>
    (label + " " + path).toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const shortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const editing = event.target instanceof HTMLElement &&
        (event.target.isContentEditable || event.target.matches("input, textarea, select"));
      if (!shortcut && (event.key !== "/" || editing)) return;
      if (event.repeat || document.querySelector(".menu-sheet[open]")) return;
      event.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else dialog.current?.showModal();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function go(path: string) {
    dialog.current?.close();
    window.open(path, "_blank", "noopener,noreferrer");
  }

  return (
    <dialog ref={dialog} className="command-layer" aria-label="Command palette"
      onClose={() => setQuery("")}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
      onKeyDown={event => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("input, button"));
        const current = items.indexOf(document.activeElement as HTMLElement);
        const step = event.key === "ArrowDown" ? 1 : -1;
        items[(current + step + items.length) % items.length].focus();
      }}>
      <div className="command-palette">
        <div className="command-search">
          <span>/</span>
          <input autoFocus value={query} onChange={event => setQuery(event.target.value)}
            onKeyDown={event => {
              if (event.key === "Enter" && results.length && !event.nativeEvent.isComposing) go(results[0].path);
            }}
            placeholder="Search commands" aria-label="Search commands" />
          <kbd>ESC</kbd>
        </div>
        <div className="command-results" data-lenis-prevent="">
          {results.map(({ label, path }) => (
            <button key={path} type="button" onClick={() => go(path)}>
              <span>{label}</span><small>{path.startsWith("/project/") ? "Case study" : path}</small>
            </button>
          ))}
          {!results.length && <p role="status">No matching command.</p>}
        </div>
        <footer>↑ ↓ Navigate · Enter Select · Esc Close</footer>
      </div>
    </dialog>
  );
}
