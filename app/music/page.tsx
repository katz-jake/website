import type { Metadata } from "next";
import { MediaList } from "@/components/media-list";
import { music } from "@/content/site-data";

export const metadata: Metadata = { title: "Music", description: "Songs Jake Katz returns to." };

export default function MusicPage() {
  return <main id="main" className="content collection-page">
    <p className="eyebrow">Songs I return to</p><h1>Music<span className="title-period">.</span></h1>
    <p className="lede">A living list of songs I want to keep close.</p>
    <div className="section-heading collection-title"><span className="section-number">01</span><h2>Influential</h2></div>
    <MediaList items={music} kind="songs" />
  </main>;
}
