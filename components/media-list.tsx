"use client";

import { useEffect, useRef, useState } from "react";
import type { MediaItem } from "@/content/site-data";

export function MediaList({ items, kind }: { items: MediaItem[]; kind: "songs" | "shows or episodes" }) {
  const [playingAudioKey, setPlayingAudioKey] = useState<string | null>(null);
  const [activeYoutubeKey, setActiveYoutubeKey] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playingKeyRef = useRef<string | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  function stopAudio() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    playingKeyRef.current = null;
    setPlayingAudioKey(null);
  }

  async function togglePreview(item: MediaItem, key: string) {
    const previewUrl = item.previewUrl;
    if (!previewUrl) return;

    if (playingKeyRef.current === key && audioRef.current) {
      stopAudio();
      return;
    }

    audioRef.current?.pause();
    setActiveYoutubeKey(null);
    const audio = new Audio(previewUrl);
    audioRef.current = audio;
    playingKeyRef.current = key;
    setPlayingAudioKey(key);
    audio.addEventListener("ended", () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        playingKeyRef.current = null;
        setPlayingAudioKey(null);
      }
    }, { once: true });
    audio.addEventListener("error", () => {
      if (audioRef.current === audio) {
        audioRef.current = null;
        playingKeyRef.current = null;
        setPlayingAudioKey(null);
      }
    }, { once: true });

    try {
      await audio.play();
    } catch {
      if (audioRef.current === audio) {
        audioRef.current = null;
        playingKeyRef.current = null;
        setPlayingAudioKey(null);
      }
    }
  }

  function toggleYoutubePreview(key: string) {
    if (activeYoutubeKey === key) {
      setActiveYoutubeKey(null);
      return;
    }

    stopAudio();
    setActiveYoutubeKey(key);
  }

  if (!items.length) {
    return <div className="empty-state"><span className="empty-mark" aria-hidden="true">✳</span><p>Your {kind} list is ready for your picks. Nothing plays automatically.</p></div>;
  }

  return (
    <ul className={`media-grid ${kind === "songs" ? "song-grid" : "podcast-grid"}`}>
      {items.map((item) => {
        const key = `${item.title}-${item.creator}`;
        const isPlayingAudio = playingAudioKey === key;
        const isPlayingYoutube = activeYoutubeKey === key;

        return (
          <li className="media-card" key={key}>
            <figure className="media-card-figure">
              <div className="media-artwork-wrap">
                {item.previewUrl ? (
                  <button
                    className={`media-artwork-control${isPlayingAudio ? " is-playing" : ""}`}
                    type="button"
                    aria-label={`${isPlayingAudio ? "Pause" : "Play audio preview of"} ${item.title} by ${item.creator}`}
                    aria-pressed={isPlayingAudio}
                    onClick={() => void togglePreview(item, key)}
                  >
                    {item.artworkUrl ? (
                      <img className="media-artwork" src={item.artworkUrl} alt="" loading="lazy" decoding="async" sizes="(max-width: 440px) 50vw, (max-width: 650px) 33vw, (max-width: 980px) 25vw, 16vw" />
                    ) : (
                      <span className="media-artwork-placeholder" aria-hidden="true" />
                    )}
                    <span className="artwork-play" aria-hidden="true"><span>{isPlayingAudio ? "Ⅱ" : "▶"}</span></span>
                  </button>
                ) : item.artworkUrl ? (
                  <img className="media-artwork" src={item.artworkUrl} alt={`${item.title} by ${item.creator}`} loading="lazy" decoding="async" sizes="(max-width: 440px) 50vw, (max-width: 650px) 33vw, (max-width: 980px) 25vw, 16vw" />
                ) : (
                  <div className="media-artwork-placeholder" role="img" aria-label={`Artwork unavailable for ${item.title} by ${item.creator}`} />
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
                {item.previewYoutubeId && (
                  <button
                    className="preview-button"
                    type="button"
                    aria-expanded={isPlayingYoutube}
                    onClick={() => toggleYoutubePreview(key)}
                  >
                    <span aria-hidden="true">{isPlayingYoutube ? "■" : "▶"}</span>
                    {isPlayingYoutube ? "Stop YouTube preview" : "Play YouTube preview"}
                  </button>
                )}
              </figcaption>
            </figure>
            {isPlayingYoutube && item.previewYoutubeId && (
              <div className="preview-player">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.previewYoutubeId)}?autoplay=1&rel=0`}
                  title={`${item.title} by ${item.creator}`}
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
