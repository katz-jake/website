import Link from "next/link";

const links = [
  ["Books", "/books"],
  ["Music", "/music"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Jake Katz home">Jake Katz</Link>
      <nav id="main-navigation" className="main-nav" aria-label="Main navigation">
        {links.map(([label, href]) => (
          <Link href={href} key={href}>{label}</Link>
        ))}
      </nav>
      <div className="header-tools">
        <div className="secondary-links" aria-label="Professional links">
          <a href="https://drive.google.com/file/d/1oY37sEzSwJ8OjTb7TFktbJZcQE1D3K-g/view" target="_blank" rel="noreferrer">Resume <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/jake-katz-905010202" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="mailto:jakedavidkatz@gmail.com">Contact</a>
        </div>
      </div>
    </header>
  );
}
