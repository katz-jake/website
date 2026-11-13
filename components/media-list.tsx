"use client";

import { useState } from "react";
import type { MediaItem } from "@/content/site-data";

export function MediaList({ items, kind }: { items: MediaItem[]; kind: "songs" | "shows or episodes" }) {
  const [activePreview, setActivePreview] = useState<string | null>(null);

  if (!items.length) {
    return <div className="empty-state"><span className="empty-mark" aria-hidden="true">✳</span><p>Your {kind} list is ready for your picks. Nothing plays automatically.</p></div>;
  }

  return (
    <ul className="media-list">
      {items.map((item) => (
        <li className="media-row" key={`${item.title}-${item.creator}`}>
          {item.previewYoutubeId && (
            <button
              className="preview-button"
              type="button"
              aria-expanded={activePreview === item.title}
              onClick={() => setActivePreview(activePreview === item.title ? null : item.title)}
            >
              <span aria-hidden="true">{activePreview === item.title ? "■" : "▶"}</span>
              {activePreview === item.title ? "Stop preview" : `Play a preview of ${item.title} by ${item.creator}`}
            </button>
          )}
          <div className="media-copy"><span className="media-title">{item.title}</span><span className="media-credit">{item.creator}</span></div>
          <div className="media-links">
            {item.spotifyUrl && <a href={item.spotifyUrl} target="_blank" rel="noreferrer">Spotify</a>}
            {item.spotifyUrl && item.appleUrl && <span aria-hidden="true"> · </span>}
            {item.appleUrl && <a href={item.appleUrl} target="_blank" rel="noreferrer">Apple Music</a>}
            {item.otherUrl && <a href={item.otherUrl} target="_blank" rel="noreferrer">Listen ↗</a>}
          </div>
          {activePreview === item.title && item.previewYoutubeId && (
            <div className="preview-player">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${item.previewYoutubeId}?autoplay=1&rel=0`}
                title={`${item.title} by ${item.creator}`}
                loading="lazy"
                allow="autoplay; encrypted-media; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
