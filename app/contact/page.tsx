import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact", description: "Contact Jake Katz." };

export default function ContactPage() {
  return <main id="main" className="content collection-page contact-page">
    <p className="eyebrow">Say hello</p><h1>Contact<span className="title-period">.</span></h1>
    <p className="lede">I’d be glad to hear from you.</p>
    <a className="contact-address" href="mailto:jakedavidkatz@gmail.com">jakedavidkatz@gmail.com <span aria-hidden="true">↗</span></a>
  </main>;
}
