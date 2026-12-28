import type { Metadata } from "next";
import Link from "next/link";
import WirecutterHeader from "@/components/sites/wirecutter/wirecutter-header";

export const metadata: Metadata = {
  title: "The Best Coffee Grinder | Wirecutter",
  description: "A product-review page prototype with an editor pick, comparison details, and testing notes.",
};

const picks = [
  { name: "Baratza Encore", label: "Best for most people", note: "A straightforward burr grinder with familiar controls and a compact footprint." },
  { name: "Compact Burr Grinder", label: "Best for small spaces", note: "A smaller option for counters where every inch matters." },
  { name: "Manual Coffee Grinder", label: "Best for travel", note: "A quiet, portable pick for grinding away from home." },
];

function ImageSpace({ label, className = "" }: { label: string; className?: string }) {
  return <div className={`wc-image-space ${className}`} role="img" aria-label={label}><span>{label}</span></div>;
}

export default function CoffeeGrinderReview() {
  return (
    <div className="wc-site">
      <WirecutterHeader />
      <main className="wc-width wc-review-page" id="content">
        <nav className="wc-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/">Kitchen</Link><span aria-hidden="true">›</span><span>Coffee grinders</span></nav>
        <header className="wc-review-heading">
          <span className="wc-kicker">The best coffee grinder</span>
          <h1>The best coffee grinder</h1>
          <p className="wc-review-deck">After researching and comparing the features that matter most, we found grinders suited to different brewing routines and budgets.</p>
          <p className="wc-byline">By Wirecutter staff <span aria-hidden="true">·</span> Updated December 2026</p>
        </header>
        <div className="wc-review-layout">
          <article className="wc-review-article">
            <ImageSpace className="wc-review-hero" label="Wide coffee grinder testing photo" />
            <p className="wc-image-caption">A large editorial image goes here. Replace this reserved space with an image you have permission to use.</p>
            <nav className="wc-review-toc" aria-label="On this page"><a href="#our-pick">Our pick</a><a href="#other-picks">Other good options</a><a href="#how-we-tested">How we tested</a><a href="#what-to-know">What to know</a></nav>
            <section id="our-pick" className="wc-pick-panel">
              <div className="wc-pick-copy"><span className="wc-kicker">Our pick · Best for most people</span><h2>Baratza Encore</h2><p>A practical starting point for a dependable cup, with uncomplicated adjustments and a familiar design.</p><a href="#why-we-like-it" className="wc-buy-link">Why we picked it <span aria-hidden="true">›</span></a></div>
              <ImageSpace label="Recommended coffee grinder product photo" />
            </section>
            <section id="why-we-like-it" className="wc-prose"><h2>Why we like it</h2><p>A good grinder should make repeatable results easy. We compare how evenly each model grinds, how simple it is to adjust, and how much effort cleanup takes. The best choice for you also depends on the kind of coffee you make and the counter space you have.</p><p>This page is a layout prototype: replace the sample pick and evaluation text with your own verified review before publishing.</p></section>
            <section id="other-picks" className="wc-other-picks"><h2>Other good options</h2>{picks.slice(1).map((pick) => <article className="wc-alternate" key={pick.name}><ImageSpace label={`${pick.name} product photo`} /><div><span className="wc-kicker">{pick.label}</span><h3>{pick.name}</h3><p>{pick.note}</p></div></article>)}</section>
            <section id="how-we-tested" className="wc-prose"><h2>How we tested</h2><p>We compare each model across grind consistency, ease of adjustment, mess, noise, and cleaning. Our testing notes explain what we measured and where a product performed differently from the alternatives.</p><div className="wc-table-wrap"><table><thead><tr><th>What we compared</th><th>Why it matters</th><th>What to look for</th></tr></thead><tbody><tr><td>Consistency</td><td>Helps make repeatable coffee</td><td>Even grounds for your brew method</td></tr><tr><td>Adjustments</td><td>Different methods need different grinds</td><td>Clear, repeatable settings</td></tr><tr><td>Cleanup</td><td>Less mess makes daily use easier</td><td>Accessible parts and simple care</td></tr></tbody></table></div></section>
            <section id="what-to-know" className="wc-prose"><h2>What to know before you buy</h2><p>Think about how you brew coffee, how many cups you make, and where the grinder will live. A larger feature set is not automatically better if the controls or cleanup make the grinder harder to use.</p><h3>Choose for your routine</h3><p>Match the adjustment range and capacity to your usual brew method. If you travel often or have limited counter space, a compact or manual model may be a better fit.</p></section>
          </article>
          <aside className="wc-review-sidebar"><h2>In this guide</h2><a href="#our-pick">Our pick</a><a href="#other-picks">Other good options</a><a href="#how-we-tested">How we tested</a><a href="#what-to-know">What to know before you buy</a><div className="wc-sidebar-pick"><ImageSpace label="Small product thumbnail" /><span className="wc-kicker">Our pick</span><h3>Baratza Encore</h3><p>Our sample recommendation for this product-guide design.</p><a href="#why-we-like-it">Read the review <span aria-hidden="true">›</span></a></div></aside>
        </div>
        <p className="wc-disclosure">Wirecutter-style demonstration page. Product names and copy here are illustrative, not a current testing result or endorsement.</p>
      </main>
      <footer className="wc-footer"><div className="wc-width"><Link className="wc-footer-logo" href="/">Wirecutter</Link><p>Independent product reviews and buying advice.</p></div></footer>
    </div>
  );
}
