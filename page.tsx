import type { Metadata } from "next";
import { MediaList } from "@/components/media-list";
import { podcasts } from "@/content/site-data";

export const metadata: Metadata = { title: "Podcasts", description: "Podcasts and episodes Jake Katz recommends." };

export default function PodcastsPage() {
  return <main id="main" className="content collection-page">
    <p className="eyebrow">Shows and episodes</p><h1>Podcasts<span className="title-period">.</span></h1>
    <p className="lede">A listening list for things worth sharing.</p>
    <div className="section-heading collection-title"><span className="section-number">01</span><h2>Recommended</h2></div>
    <MediaList items={podcasts} kind="shows or episodes" />
  </main>;
}
