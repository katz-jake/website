"use client";

import { useMemo, useState } from "react";
import type { Book } from "@/content/site-data";

export function BookBrowser({ items }: { items: Book[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"featured" | "title" | "author">("featured");

  const visible = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    const matches = items.filter((book) => `${book.title} ${book.author}`.toLocaleLowerCase().includes(q));
    if (sort === "title") return [...matches].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "author") return [...matches].sort((a, b) => a.author.localeCompare(b.author));
    return matches;
  }, [items, query, sort]);

  return (
    <>
      <div className="collection-tools">
        <label className="search-field">
          <span className="sr-only">Search books</span>
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a title or author" />
        </label>
        <label className="sort-field">Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)}>
            <option value="featured">Featured</option><option value="title">Title</option><option value="author">Author</option>
          </select>
        </label>
      </div>
      <p className="result-count" aria-live="polite">{visible.length} {visible.length === 1 ? "book" : "books"}</p>
      {visible.length ? (
        <ul className="book-grid">
          {visible.map((book, index) => (
            <li className="book-card" key={`${book.title}-${book.author}`}>
              <span className="book-index">{String(index + 1).padStart(2, "0")}</span>
              <div><h2>{book.title}</h2><p>{book.author}</p></div>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </li>
          ))}
        </ul>
      ) : <p className="empty-list">No books match that search. Try another title or author.</p>}
    </>
  );
}
