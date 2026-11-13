import type { Book } from "@/content/site-data";

export function BookBrowser({ items }: { items: Book[] }) {
  return (
    <ul className="catalog-list book-list">
      {items.map((book) => (
        <li className="catalog-row" key={`${book.title}-${book.author}`}>
          <span className="catalog-title">{book.title}</span>
          <span className="catalog-credit">{book.author}</span>
        </li>
      ))}
    </ul>
  );
}
