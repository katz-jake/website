import type { Metadata } from "next";
import { MediaList } from "@/components/media-list";
import { music } from "@/content/site-data";

export const metadata: Metadata = { title: "Music", description: "Songs Jake Katz returns to." };

export default function MusicPage() {
  return <main id="main" className="content collection-page">
    <h1>Music</h1>
    <p className="sample-note">Three sample songs are here so you can try the preview buttons. Replace them with your own picks whenever you’re ready.</p>
    <MediaList items={music} kind="songs" />
  </main>;
}
