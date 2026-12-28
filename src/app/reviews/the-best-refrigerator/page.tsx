import type { Metadata } from "next";
import Link from "next/link";
import WirecutterHeader from "@/components/sites/wirecutter/wirecutter-header";

export const metadata: Metadata = {
  title: "The Best Refrigerator | Wirecutter",
  description:
    "A refrigerator buying-guide page prototype, with room for product photography, recommendations, and testing notes.",
};

const alternatives = [
  {
    name: "A counter-depth option",
    label: "Best for a streamlined fit",
    description:
      "A shallower cabinet profile can sit more neatly with surrounding counters, though interior capacity may be lower.",
  },
  {
    name: "A compact refrigerator",
    label: "Best for smaller spaces",
    description:
      "A narrower footprint can suit an apartment or secondary kitchen. Check usable shelf and door-bin space before choosing.",
  },
];

function ImageSpace({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`wc-image-space ${className}`} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}

export default function RefrigeratorReview() {
  return (
    <div className="wc-site">
      <WirecutterHeader />
      <main className="wc-width wc-review-page" id="content">
        <nav className="wc-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href="/">Kitchen</Link>
          <span aria-hidden="true">›</span>
          <span>Refrigerators</span>
        </nav>
        <header className="wc-review-heading">
          <span className="wc-kicker">The Wirecutter guide</span>
          <h1>The best refrigerator</h1>
          <p className="wc-review-deck">
            The right refrigerator should fit your kitchen, your groceries, and the way your household cooks. This guide layout makes space for recommendations, product photography, and the details behind each pick.
          </p>
          <p className="wc-byline">By Wirecutter staff <span aria-hidden="true">·</span> Buying guide</p>
        </header>
        <div className="wc-review-layout">
          <article className="wc-review-article">
            <ImageSpace className="wc-review-hero" label="Reserved space for a wide refrigerator kitchen photo" />
            <p className="wc-image-caption">Reserved for an editorial image you have permission to use.</p>
            <nav className="wc-review-toc" aria-label="On this page">
              <a href="#our-pick">Our pick</a>
              <a href="#other-picks">Other good options</a>
              <a href="#how-to-choose">How to choose</a>
              <a href="#how-we-tested">How we tested</a>
            </nav>
            <section id="our-pick" className="wc-pick-panel">
              <div className="wc-pick-copy">
                <span className="wc-kicker">Our pick · Recommendation slot</span>
                <h2>Your recommended refrigerator</h2>
                <p>
                  Add the selected model, verified specifications, and the reasons it stands out for the intended buyer.
                </p>
                <a href="#how-we-tested" className="wc-buy-link">How we evaluated refrigerators <span aria-hidden="true">›</span></a>
              </div>
              <ImageSpace label="Reserved space for the recommended refrigerator product photo" />
            </section>
            <section id="why-we-like-it" className="wc-prose">
              <h2>Why we like it</h2>
              <p>
                A useful recommendation should explain how a refrigerator performs in everyday use: how easy it is to organize, whether temperatures stay consistent, and how its dimensions work in a real kitchen. Add your verified test results and model-specific findings here.
              </p>
            </section>
            <section id="other-picks" className="wc-other-picks">
              <h2>Other good options</h2>
              {alternatives.map((option) => (
                <article className="wc-alternate" key={option.name}>
                  <ImageSpace label={`Reserved space for ${option.name} product photo`} />
                  <div>
                    <span className="wc-kicker">{option.label}</span>
                    <h3>{option.name}</h3>
                    <p>{option.description}</p>
                  </div>
                </article>
              ))}
            </section>
            <section id="how-to-choose" className="wc-prose">
              <h2>What to know before you buy</h2>
              <p>
                Measure the full opening, including height, width, depth, and the clearance needed for doors and drawers. Check the delivery path too: doorways, hallways, and turns can matter as much as the appliance opening.
              </p>
              <h3>Choose a configuration that fits your routine</h3>
              <p>
                French-door, side-by-side, and top-freezer designs organize food differently. Think about what you reach for most, how much freezer space you need, and whether counter depth is worth trading some capacity.
              </p>
            </section>
            <section id="how-we-tested" className="wc-prose">
              <h2>How we tested</h2>
              <p>
                This section is reserved for the review team’s documented process, including the models evaluated, measurement criteria, and real-world use. Add substantiated findings before presenting this page as a completed product recommendation.
              </p>
              <div className="wc-table-wrap">
                <table>
                  <thead><tr><th>What to compare</th><th>Why it matters</th><th>What to verify</th></tr></thead>
                  <tbody>
                    <tr><td>Dimensions</td><td>Ensures the appliance fits the space</td><td>Opening, doors, drawers, and delivery path</td></tr>
                    <tr><td>Storage layout</td><td>Determines how usable the capacity feels</td><td>Shelf positions, bins, and freezer access</td></tr>
                    <tr><td>Operation</td><td>Affects daily convenience</td><td>Temperature performance, noise, and controls</td></tr>
                  </tbody>
                </table>
              </div>
            </section>
          </article>
          <aside className="wc-review-sidebar">
            <h2>In this guide</h2>
            <a href="#our-pick">Our pick</a>
            <a href="#other-picks">Other good options</a>
            <a href="#how-to-choose">What to know before you buy</a>
            <a href="#how-we-tested">How we tested</a>
            <div className="wc-sidebar-pick">
              <ImageSpace label="Reserved space for refrigerator thumbnail" />
              <span className="wc-kicker">Recommendation slot</span>
              <h3>Our refrigerator pick</h3>
              <p>Add a verified model name and concise summary.</p>
              <a href="#our-pick">Read the recommendation <span aria-hidden="true">›</span></a>
            </div>
          </aside>
        </div>
        <p className="wc-disclosure">Product-guide page prototype. Recommendation names and testing results should be added only after verification. Image areas are reserved for assets you have permission to use.</p>
      </main>
      <footer className="wc-footer"><div className="wc-width"><Link className="wc-footer-logo" href="/">Wirecutter</Link><p>Independent product reviews and buying advice.</p></div></footer>
    </div>
  );
}
