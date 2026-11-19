"use client";

import { useEffect, useRef, useState } from "react";
import type { MediaItem } from "@/content/site-data";

export function MediaList({ items, kind }: { items: MediaItem[]; kind: "songs" | "shows or episodes" }) {
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playingKeyRef = useRef<string | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  async function togglePreview(item: MediaItem, key: string) {
    if (!item.previewUrl) return;

    if (playingKeyRef.current === key && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
      playingKeyRef.current = null;
      setPlayingKey(null);
      return;
    }

    audioRef.current?.pause();
    const audio = new Audio(item.previewUrl);
    audioRef.current = audio;
    playingKeyRef.current = key;
    setPlayingKey(key);
    audio.addEventListener("ended", () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        playingKeyRef.current = null;
        setPlayingKey(null);
      }
    }, { once: true });
    audio.addEventListener("error", () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        playingKeyRef.current = null;
        setPlayingKey(null);
      }
    }, { once: true });

    try {
      await audio.play();
    } catch {
      if (audioRef.current === audio) {
        audioRef.current = null;
        playingKeyRef.current = null;
        setPlayingKey(null);
      }
    }
  }

  if (!items.length) {
    return <div className="empty-state"><span className="empty-mark" aria-hidden="true">✳</span><p>Your {kind} list is ready for your picks. Nothing plays automatically.</p></div>;
  }

  return (
    <ul className={`media-grid ${kind === "songs" ? "song-grid" : "podcast-grid"}`}>
      {items.map((item) => {
        const key = `${item.title}-${item.creator}`;
        const isPlaying = playingKey === key;

        return (
          <li className="media-card" key={key}>
            <figure className="media-card-figure">
              <div className="media-artwork-wrap">
                {item.previewUrl ? (
                  <button
                    className={`media-artwork-control${isPlaying ? " is-playing" : ""}`}
                    type="button"
                    aria-label={`${isPlaying ? "Pause" : "Play a preview of"} ${item.title} by ${item.creator}`}
                    aria-pressed={isPlaying}
                    onClick={() => void togglePreview(item, key)}
                  >
                    <img className="media-artwork" src={item.artworkUrl} alt="" loading="lazy" decoding="async" sizes="(max-width: 440px) 50vw, (max-width: 650px) 33vw, (max-width: 980px) 25vw, 16vw" />
                    <span className="artwork-play" aria-hidden="true"><span>{isPlaying ? "Ⅱ" : "▶"}</span></span>
                  </button>
                ) : (
                  <img className="media-artwork" src={item.artworkUrl} alt={`${item.title} by ${item.creator}`} loading="lazy" decoding="async" sizes="(max-width: 440px) 50vw, (max-width: 650px) 33vw, (max-width: 980px) 25vw, 16vw" />
                )}
              </div>
              <figcaption className="media-caption">
                <div className="media-title">{item.title}</div>
                <div className="media-credit">{item.creator}</div>
                <div className="media-links">
                  {item.spotifyUrl && <a href={item.spotifyUrl} target="_blank" rel="noreferrer">Spotify</a>}
                  {item.spotifyUrl && item.appleUrl && <span aria-hidden="true"> · </span>}
                  {item.appleUrl && <a href={item.appleUrl} target="_blank" rel="noreferrer">Apple Music</a>}
                  {item.otherUrl && <a href={item.otherUrl} target="_blank" rel="noreferrer">Listen ↗</a>}
                </div>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
