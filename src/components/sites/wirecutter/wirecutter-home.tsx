import Link from "next/link";
import WirecutterHeader from "@/components/sites/wirecutter/wirecutter-header";

const latest = [
  { category: "Kitchen", title: "The best refrigerator", detail: "What to know when choosing a refrigerator for your home.", href: "/reviews/the-best-refrigerator/" },
  { category: "Kitchen", title: "The best coffee grinder", detail: "A consistent grind for better coffee at home.", href: "/reviews/best-coffee-grinder/" },
  { category: "Home", title: "The best air purifiers", detail: "What to know before choosing a purifier.", href: "/reviews/best-coffee-grinder/" },
  { category: "Tech", title: "Our favorite everyday headphones", detail: "Comfortable picks for work, travel, and home.", href: "/reviews/best-coffee-grinder/" },
];

const departments = [
  {
    title: "Kitchen",
    items: ["The best coffee grinder", "Cookware we recommend", "Tools for easier weeknight meals"],
  },
  {
    title: "Home & Garden",
    items: ["The best air purifiers", "A better way to clean", "Comfortable upgrades for your home"],
  },
  {
    title: "Tech",
    items: ["The best headphones", "Useful tech for working from home", "Chargers and accessories worth buying"],
  },
];

function ImageSpace({ label = "Image space", className = "" }: { label?: string; className?: string }) {
  return <div className={`wc-image-space ${className}`} role="img" aria-label={label}><span>{label}</span></div>;
}

export default function WirecutterHome() {
  return (
    <div className="wc-site">
      <WirecutterHeader />
      <main id="content" className="wc-width">
        <div className="wc-ed-note">Independent reviews, tested for real life. <Link href="/reviews/best-coffee-grinder/">How we test <span aria-hidden="true">›</span></Link></div>
        <div className="wc-front-grid">
          <aside className="wc-latest" aria-labelledby="wc-latest-title">
            <h2 id="wc-latest-title" className="wc-rule-heading">The latest</h2>
            {latest.map((story) => (
              <article className="wc-latest-item" key={story.title}>
                <span>{story.category}</span>
                <h3><Link href={story.href}>{story.title}</Link></h3>
                <p>{story.detail}</p>
              </article>
            ))}
          </aside>
          <article className="wc-lead">
            <Link href="/reviews/best-coffee-grinder/" className="wc-lead-photo-link" aria-label="Read our coffee grinder guide">
              <div className="wc-contact-sheet"><ImageSpace label="Lead story image" /><ImageSpace label="Testing image" /><ImageSpace label="Product image" /><ImageSpace label="Detail image" /></div>
            </Link>
            <div className="wc-lead-copy">
              <span className="wc-kicker">The Wirecutter guide</span>
              <h1><Link href="/reviews/best-coffee-grinder/">The best coffee grinder</Link></h1>
              <p className="wc-byline">By the Wirecutter staff <span aria-hidden="true">·</span> Updated today</p>
              <p className="wc-deck">After comparing the details that matter, we found dependable picks for making better coffee at home.</p>
              <div className="wc-related"><strong>In this guide</strong><Link href="/reviews/best-coffee-grinder/">Our pick, other good options, and how we tested</Link></div>
            </div>
          </article>
          <aside className="wc-side-pick" aria-labelledby="wc-side-title">
            <h2 id="wc-side-title" className="wc-rule-heading">Our top picks</h2>
            <Link href="/reviews/best-coffee-grinder/" className="wc-side-image"><ImageSpace label="Coffee grinder image" /></Link>
            <span className="wc-kicker">Kitchen</span>
            <h3><Link href="/reviews/best-coffee-grinder/">The best coffee grinder</Link></h3>
            <p>A reliable choice for a great cup, day after day.</p>
            <Link href="/reviews/best-coffee-grinder/" className="wc-text-link">Read the review <span aria-hidden="true">›</span></Link>
          </aside>
        </div>

        <section className="wc-section" aria-labelledby="wc-popular-title">
          <div className="wc-section-title"><h2 id="wc-popular-title">What to buy right now</h2><Link href="/reviews/best-coffee-grinder/">See all reviews <span aria-hidden="true">›</span></Link></div>
          <div className="wc-card-row">
            {latest.map((story) => (
              <article className="wc-card" key={story.title}>
                <Link href={story.href}><ImageSpace label={`${story.category} story image`} /></Link>
                <span className="wc-kicker">{story.category}</span>
                <h3><Link href={story.href}>{story.title}</Link></h3>
                <p>{story.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {departments.map((department) => (
          <section className="wc-section" id={department.title === "Kitchen" ? "kitchen" : department.title === "Home & Garden" ? "home-garden" : "tech"} key={department.title}>
            <div className="wc-section-title"><h2>{department.title}</h2><Link href="/reviews/best-coffee-grinder/">All {department.title} guides <span aria-hidden="true">›</span></Link></div>
            <div className="wc-card-row">
              {department.items.map((title, index) => (
                <article className="wc-card" key={title}>
                  <Link href="/reviews/best-coffee-grinder/"><ImageSpace label={`${department.title} guide image ${index + 1}`} /></Link>
                  <span className="wc-kicker">{department.title}</span>
                  <h3><Link href="/reviews/best-coffee-grinder/">{title}</Link></h3>
                  <p>Expert advice and considered recommendations for everyday life.</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>
      <footer className="wc-footer"><div className="wc-width"><Link className="wc-footer-logo" href="/">Wirecutter</Link><p>Independent product reviews and buying advice.</p><span>Illustrative design replica. Image areas are reserved for your own assets.</span></div></footer>
    </div>
  );
}
