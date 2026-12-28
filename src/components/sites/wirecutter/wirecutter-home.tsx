import WirecutterHeader from "@/components/sites/wirecutter/wirecutter-header";

type Story = {
  title: string;
  detail?: string;
  date?: string;
};

const latestStories: Story[] = [
  { title: "I’m Not a Barista, but This Milk Frother Sure Makes Me Feel Like One", date: "Today" },
  { title: "Cardboard Boxes Are the Best Toys. This Kid-Safe Saw Makes Them Even Better.", date: "December 26" },
  { title: "13 Climbing Picks We’d Buy Again", date: "December 24" },
];

const relatedStories = [
  "I Filmed My Wedding With a 25-Year-Old Sony Handycam. It Was Beautiful.",
  "I Never Thought I’d Buy a CD Player Again — Until I Found This One",
  "My Favorite Streaming Service Is a DVD Player and My Library Card",
];

const deals = [
  { title: "Bio Ionic Long Barrel Curling Iron (1.25-Inch)", price: "$75", oldPrice: "$92", store: "Woot" },
  { title: "Vince Camuto Pertula Pointed Toe Ankle Bootie", price: "$76", oldPrice: "$159", store: "Nordstrom" },
  { title: "A travel-ready kit for the everyday carry", price: "$28", oldPrice: "$42", store: "Amazon" },
];

const guideSections: { id: string; title: string; articles: Story[] }[] = [
  {
    id: "gifts",
    title: "Gifts",
    articles: [
      { title: "Touch Grass With These Analog Gifts", detail: "Thoughtful ideas for a simpler, screen-free day." },
      { title: "The Perfect Gift for a Life Event? A Recipe Journal", detail: "A personal keepsake for the recipes worth remembering." },
      { title: "21 Things Our Gifts Editor Is Actually Giving This Year", detail: "Small delights selected by people who test gifts for a living." },
    ],
  },
  {
    id: "home-garden",
    title: "Home & Garden",
    articles: [
      { title: "The Best Air Purifiers", detail: "Quiet, capable picks for cleaner air at home." },
      { title: "A Better Night’s Sleep Starts With the Right Mattress", detail: "Comfortable options for different rooms and budgets." },
      { title: "Small Fixes That Make a Home Work Better", detail: "Tested essentials for everyday living." },
    ],
  },
  {
    id: "kitchen",
    title: "Kitchen",
    articles: [
      { title: "The Best Dish Racks to Keep Your Plates Organized", detail: "A sturdy rack that dries dishes without taking over the counter." },
      { title: "The Best French-Door Refrigerators", detail: "Roomy, practical refrigerators selected after research and testing." },
      { title: "Store-Bought Shortcuts Worth Keeping on Hand", detail: "Our kitchen team’s favorite helpers for busy days." },
    ],
  },
  {
    id: "health",
    title: "Health & Lifestyle",
    articles: [
      { title: "How to Make Everyday Routines Feel Easier", detail: "Comfortable, dependable gear chosen by our experts." },
      { title: "The Best Personal-Care Tools", detail: "The things our testers reach for again and again." },
      { title: "A Guide to Better Rest", detail: "Practical picks for winding down and waking up refreshed." },
    ],
  },
  {
    id: "tech",
    title: "Tech",
    articles: [
      { title: "The Best Wi-Fi Mesh-Networking Systems", detail: "Reliable coverage for work, movies, and the rooms between." },
      { title: "Finally, an iPhone Camera App You’ll Actually Use", detail: "Natural-looking presets make mobile photography fun again." },
      { title: "The Best Beginner Board Games for Adults", detail: "Approachable games that make a good night in." },
    ],
  },
  {
    id: "baby-kid",
    title: "Baby & Kid",
    articles: [
      { title: "These Lightweight Car Seats Make Traveling Easier", detail: "Seven travel-friendly options after testing 25 seats." },
      { title: "Kids Love Zipping Around on These Scooters", detail: "A durable scooter that grows with the fun." },
      { title: "We Tested Nearly 70 Kids’ Winter Coats", detail: "Warm, comfortable layers for cold-weather adventures." },
    ],
  },
  {
    id: "style",
    title: "Style",
    articles: [
      { title: "Waterproof, Wearable Jewelry Under $150", detail: "Well-made pieces for daily wear and special occasions." },
      { title: "The Best of Uniqlo’s Outerwear", detail: "Fleeces and down jackets that are actually great." },
      { title: "The Best Carry-On Luggage", detail: "A dependable travel companion for the overhead bin." },
    ],
  },
];

function ImageSpace({ className = "" }: { className?: string }) {
  return <div className={`image-space ${className}`} aria-hidden="true" />;
}

function SectionRule({ children }: { children: React.ReactNode }) {
  return <h2 className="section-rule">{children}</h2>;
}

function LatestRail() {
  return (
    <aside className="latest-rail" aria-label="The latest stories">
      <ImageSpace className="rail-photo" />
      <a className="rail-feature" href="#feature">
        <strong>I Lived Like It Was 1996</strong>
        <span>One Wirecutter journalist replaced nearly everything in his home with their 1996 counterparts.</span>
      </a>
      <SectionRule>The latest</SectionRule>
      <ul className="latest-list">
        {latestStories.map((story) => (
          <li key={story.title}>
            <a href="#latest"><strong>{story.title}</strong><span>{story.date}</span></a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function HeroStory() {
  return (
    <article className="hero-story" id="feature">
      <a className="hero-image-link" href="#feature" aria-label="Read I Transformed My Home With Gear From 1996">
        <div className="contact-sheet" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => <span className="image-space" key={index} />)}
        </div>
      </a>
      <div className="hero-copy">
        <h1><a href="#feature">I Transformed My Home With Gear From 1996. It Was Nostalgic. And Annoying.</a></h1>
        <p className="byline">by Liam McCabe</p>
        <p className="hero-deck">People love to romanticize the past. But after our writer retrofitted his life to 1996, he found plenty to love about the present.</p>
        <div className="related-block">
          <h2>Related</h2>
          <ul>
            {relatedStories.map((story) => <li key={story}><a href="#latest">{story}</a></li>)}
          </ul>
        </div>
      </div>
    </article>
  );
}

function DealsRail() {
  return (
    <aside className="deals-rail" id="deals" aria-label="Daily deals">
      <SectionRule>Daily deals</SectionRule>
      <p className="rail-intro">Price drops on products<br />we already love</p>
      <ul className="deal-list">
        {deals.map((deal) => (
          <li className="deal-item" key={deal.title}>
            <a href="#deals" className="deal-image-link" aria-label={`See ${deal.title}`}><ImageSpace className="deal-image" /></a>
            <a href="#deals" className="deal-title">{deal.title}</a>
            <p className="deal-price"><strong>{deal.price}</strong> <del>{deal.oldPrice}</del> from {deal.store}</p>
            <p className="deal-shipping">With free shipping for Prime members</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function GuideSection({ id, title, articles }: { id: string; title: string; articles: Story[] }) {
  return (
    <section className="guide-section" id={id}>
      <div className="guide-heading">
        <SectionRule>{title}</SectionRule>
        <a href={`#${id}`} className="see-all">See all {title.toLowerCase()} <span aria-hidden="true">›</span></a>
      </div>
      <div className="guide-grid">
        {articles.map((article) => (
          <article className="guide-card" key={article.title}>
            <a href={`#${id}`} className="guide-image-link" aria-label={article.title}><ImageSpace className="guide-image" /></a>
            <div className="guide-card-copy">
              <p className="eyebrow">The Wirecutter guide</p>
              <h3><a href={`#${id}`}>{article.title}</a></h3>
              <p>{article.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function GiftFinder() {
  return (
    <section className="gift-finder" id="gift-finder" aria-labelledby="gift-finder-title">
      <div className="gift-finder-copy">
        <p className="eyebrow">A little help from our experts</p>
        <h2 id="gift-finder-title">Need help finding the perfect gift?</h2>
        <p>Tell us your trickiest gifting conundrum for instant, expert-approved ideas.</p>
      </div>
      <form action="https://www.nytimes.com/search" method="get" role="search" className="gift-finder-form">
        <label htmlFor="gift-query">I need a gift for…</label>
        <div className="gift-input-wrap">
          <input id="gift-query" name="query" type="search" placeholder="A curious cook, a new parent…" />
          <button type="submit" aria-label="Find gift ideas">Find ideas <span aria-hidden="true">›</span></button>
        </div>
        <p>Thoughtful picks, selected by people who test them.</p>
      </form>
    </section>
  );
}

function NewsletterBand() {
  return (
    <section className="newsletter-band" id="store">
      <div>
        <p className="eyebrow">The Wirecutter edit</p>
        <h2>Good advice, straight to your inbox.</h2>
        <p>Expert advice. Very good deals. The best things we’ve tested lately.</p>
      </div>
      <a className="newsletter-link" href="https://www.nytimes.com/newsletters">Explore our newsletters <span aria-hidden="true">›</span></a>
    </section>
  );
}

export default function WirecutterHome() {
  return (
    <div className="wirecutter-site" id="top">
      <WirecutterHeader />
      <main id="content">
        <div className="disclosure page-width">
          <p>We independently review everything we recommend. When you buy through our links, we may earn a commission. <a href="https://www.nytimes.com/wirecutter/about/">Learn more <span aria-hidden="true">›</span></a></p>
        </div>
        <div className="front-page-grid page-width">
          <LatestRail />
          <HeroStory />
          <DealsRail />
        </div>
        <div className="below-fold page-width">
          <GiftFinder />
          <div className="latest-section" id="latest">
            <div className="guide-heading">
              <SectionRule>More from Wirecutter</SectionRule>
              <a href="#latest" className="see-all">All stories <span aria-hidden="true">›</span></a>
            </div>
            <div className="guide-grid latest-cards">
              {[
                { title: "The Best Sleds for Winter Adventures", detail: "From a fast snow tube to a sled for the whole family." },
                { title: "A Foldable Desk That Freed Up a Home Office", detail: "A compact, flexible workspace for small rooms." },
                { title: "A Great Flashlight Does More Than Your Phone", detail: "Our picks for work, camping, and power outages." },
              ].map((story) => (
                <article className="guide-card" key={story.title}>
                  <a href="#latest" className="guide-image-link" aria-label={story.title}><ImageSpace className="guide-image" /></a>
                  <div className="guide-card-copy">
                    <p className="eyebrow">Latest stories</p>
                    <h3><a href="#latest">{story.title}</a></h3>
                    <p>{story.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="department-sections">
            {guideSections.map((section) => <GuideSection key={section.id} {...section} />)}
          </div>
          <NewsletterBand />
        </div>
      </main>
      <footer className="site-footer">
        <div className="page-width footer-content">
          <a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark" aria-hidden="true">W</span><span>Wirecutter</span></a>
          <p>Independent advice for a life well lived.</p>
          <a href="https://www.nytimes.com/wirecutter/about/">About Wirecutter</a>
        </div>
      </footer>
    </div>
  );
}
