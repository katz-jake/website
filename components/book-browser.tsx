import type { Book } from "@/content/site-data";

export function BookBrowser({ items }: { items: Book[] }) {
  return (
    <ul className="catalog-list book-list">
      {items.map((book) => (
        <li className="catalog-row" key={`${book.title}-${book.author}`}>
          <figure className="book-card">
            {book.coverUrl ? (
              <a
                href={book.buyUrl ?? `https://www.barnesandnoble.com/search?q=${encodeURIComponent(`${book.title} ${book.author}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Find ${book.title} by ${book.author} at Barnes & Noble`}
              >
                <img
                  className="book-cover"
                  src={book.coverUrl}
                  alt={`Cover of ${book.title}`}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 440px) 50vw, (max-width: 650px) 33vw, (max-width: 980px) 20vw, 14vw"
                />
              </a>
            ) : (
              <div className="book-cover book-cover-placeholder" aria-hidden="true" />
            )}
            <figcaption className="book-caption">
              <span className="catalog-title">{book.title}</span>
              <span className="catalog-credit">{book.author}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
