import type { Metadata } from "next";

export const metadata: Metadata = { title: "Interests", description: "Interests and explorations by Jake Katz." };

export default function InterestsPage() {
  return <main id="main" className="content collection-page interests-page">
    <p className="eyebrow">Curiosity in progress</p><h1>Interests<span className="title-period">.</span></h1>
  </main>;
}
