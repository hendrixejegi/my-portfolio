import Link from "next/link";
import { contact } from "./content";

export function Header({ home = false }: { home?: boolean }) {
  const root = home ? "" : "/";
  return (
    <header className="site-header wrap">
      <a className="wordmark" href={home ? "#top" : "/"} aria-label="Hendrix Ejegi home">HE<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href={root + "#work"}>Work</a>
        <a href={root + "#about"}>About</a>
        <a href={root + "#skills"}>Skills</a>
        <a href={root + "#contact"}>Contact</a>
      </nav>
      <a className="resume-nav" href="/resume.pdf">Résumé <span aria-hidden="true">↗</span></a>
    </header>
  );
}

export function ProjectLinks({ name, demo, source }: { name: string; demo?: string; source?: string }) {
  if (!demo && !source) return null;
  return (
    <div className="link-row">
      {demo && <a href={demo} aria-label={name + " live demo"}>Live demo <span aria-hidden="true">↗</span></a>}
      {source && <a href={source} aria-label={name + " source code"}>Source code <span aria-hidden="true">↗</span></a>}
    </div>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return <ul aria-label="Technologies" className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Link className="wordmark" href="/" aria-label="Hendrix Ejegi home">HE<span>.</span></Link>
        <small>Hendrix Ejegi · Frontend Developer</small>
        <a href={contact.github}>GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  );
}
