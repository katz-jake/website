import type { MediaItem } from "@/content/site-data";

export function MediaList({ items, kind }: { items: MediaItem[]; kind: "songs" | "shows or episodes" }) {
  if (!items.length) {
    return <div className="empty-state"><span className="empty-mark" aria-hidden="true">✳</span><p>Your {kind} list is ready for your picks. Nothing plays automatically.</p></div>;
  }

  return (
    <ul className="media-list">
      {items.map((item) => (
        <li className="media-row" key={`${item.title}-${item.creator}`}>
          <div className="media-copy"><span className="media-title">{item.title}</span><span className="media-credit">{item.creator}</span></div>
          <div className="media-links">
            {item.spotifyUrl && <a href={item.spotifyUrl} target="_blank" rel="noreferrer">Spotify ↗</a>}
            {item.appleUrl && <a href={item.appleUrl} target="_blank" rel="noreferrer">Apple Music ↗</a>}
            {item.otherUrl && <a href={item.otherUrl} target="_blank" rel="noreferrer">Listen ↗</a>}
          </div>
        </li>
      ))}
    </ul>
  );
}
