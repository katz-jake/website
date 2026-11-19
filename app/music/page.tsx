import type { Metadata } from "next";
import { MediaList } from "@/components/media-list";
import { music } from "@/content/site-data";

export const metadata: Metadata = { title: "Music", description: "Songs Jake Katz returns to." };

export default function MusicPage() {
  return <main id="main" className="content collection-page gallery-page music-page">
    <h1>Music</h1>
    <MediaList items={music} kind="songs" />
  </main>;
}
