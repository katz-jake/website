import type { Metadata } from "next";
import { BookBrowser } from "@/components/book-browser";
import { books } from "@/content/site-data";

export const metadata: Metadata = { title: "Books", description: "Books Jake Katz has enjoyed and recommends." };

export default function BooksPage() {
  return (
    <main id="main" className="content collection-page gallery-page books-page">
      <h1>Books</h1>
      <div className="collection-section">
        <BookBrowser items={books} />
      </div>
    </main>
  );
}
