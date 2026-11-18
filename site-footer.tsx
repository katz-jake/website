import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>Jake Katz · New York</span>
      <div className="footer-links">
        <Link href="/">Home</Link>
        <a href="mailto:jakedavidkatz@gmail.com">Email</a>
      </div>
    </footer>
  );
}
