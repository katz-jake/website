import type { Metadata } from "next";

export const metadata: Metadata = { title: "People", description: "People whose work and ideas matter to Jake Katz." };

export default function PeoplePage() {
  return <main id="main" className="content collection-page">
    <p className="eyebrow">People and perspective</p><h1>People<span className="title-period">.</span></h1>
    <p className="lede">A place for the people whose work, ideas, and company I want to remember and share.</p>
    <div className="empty-state"><span className="empty-mark" aria-hidden="true">✳</span><p>This list is ready to grow.</p></div>
  </main>;
}
