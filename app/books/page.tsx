import type { Metadata } from "next";
import { BookBrowser } from "@/components/book-browser";
import { books } from "@/content/site-data";

export const metadata: Metadata = { title: "Books", description: "Books Jake Katz has enjoyed and recommends." };

export default function BooksPage() {
  return (
    <main id="main" className="content collection-page">
      <p className="eyebrow">A reading list</p><h1>Books<span className="title-period">.</span></h1>
      <p className="lede">A few books I’ve enjoyed and continue to think about.</p>
      <div className="section-heading collection-title"><span className="section-number">01</span><h2>Influential</h2></div>
      <BookBrowser items={books} />
    </main>
  );
}
