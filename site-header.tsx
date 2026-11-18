"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  ["Books", "/books"],
  ["Music", "/music"],
  ["Podcasts", "/podcasts"],
  ["People", "/people"],
  ["Interests", "/interests"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Jake Katz home">Jake Katz</Link>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span>{menuOpen ? "Close" : "Menu"}</span><span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
      </button>
      <nav id="main-navigation" className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <Link href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</Link>
        ))}
      </nav>
      <div className="header-tools">
        <div className="secondary-links" aria-label="Professional links">
          <a href="https://drive.google.com/file/d/1oY37sEzSwJ8OjTb7TFktbJZcQE1D3K-g/view" target="_blank" rel="noreferrer">Resume <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/jake-katz-905010202" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </header>
  );
}
