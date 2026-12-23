import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Command,
  GitBranch,
  MessageCircle,
  MoreHorizontal,
  Search,
  Sparkles,
} from "lucide-react";
import "./linear-home.css";

type AssetPair = {
  desktop: string;
  mobile: string;
  desktopWidth: number;
  desktopHeight: number;
  mobileWidth: number;
  mobileHeight: number;
  alt: string;
};

const assets: Record<string, AssetPair> = {
  signals: {
    desktop: "/sites/linear/foundation-signals-wide.png",
    mobile: "/sites/linear/foundation-signals-mobile.png",
    desktopWidth: 448,
    desktopHeight: 288,
    mobileWidth: 390,
    mobileHeight: 440,
    alt: "Linear Signals product interface",
  },
  documents: {
    desktop: "/sites/linear/foundation-documents-wide.png",
    mobile: "/sites/linear/foundation-documents-mobile.png",
    desktopWidth: 448,
    desktopHeight: 440,
    mobileWidth: 390,
    mobileHeight: 440,
    alt: "Linear Documents product interface",
  },
  workbench: {
    desktop: "/sites/linear/ai-workbench-wide.png",
    mobile: "/sites/linear/ai-workbench-mobile.png",
    desktopWidth: 896,
    desktopHeight: 640,
    mobileWidth: 390,
    mobileHeight: 560,
    alt: "Linear Workbench interface with an agent session",
  },
  code: {
    desktop: "/sites/linear/ai-code-wide.png",
    mobile: "/sites/linear/ai-code-mobile.png",
    desktopWidth: 448,
    desktopHeight: 640,
    mobileWidth: 390,
    mobileHeight: 560,
    alt: "Linear Code product interface",
  },
  reviewAgent: {
    desktop: "/sites/linear/review-agent-wide.png",
    mobile: "/sites/linear/review-agent-mobile.png",
    desktopWidth: 672,
    desktopHeight: 560,
    mobileWidth: 390,
    mobileHeight: 560,
    alt: "Linear Review Agent interface",
  },
  reviewDiffs: {
    desktop: "/sites/linear/review-diffs-wide.png",
    mobile: "/sites/linear/review-diffs-mobile.png",
    desktopWidth: 672,
    desktopHeight: 440,
    mobileWidth: 390,
    mobileHeight: 560,
    alt: "Guided review and code diff interface",
  },
  autopilot: {
    desktop: "/sites/linear/operations-autopilot-wide.png",
    mobile: "/sites/linear/operations-autopilot-mobile.png",
    desktopWidth: 672,
    desktopHeight: 640,
    mobileWidth: 390,
    mobileHeight: 560,
    alt: "Linear Autopilot workflow interface",
  },
  automations: {
    desktop: "/sites/linear/operations-automations-wide.png",
    mobile: "/sites/linear/operations-automations-mobile.png",
    desktopWidth: 672,
    desktopHeight: 488,
    mobileWidth: 390,
    mobileHeight: 560,
    alt: "Linear Automations interface",
  },
};

const navGroups = [
  {
    label: "Product",
    items: [
      ["Signals", "https://linear.app/signals"],
      ["Documents", "https://linear.app/documents"],
      ["Workbench", "https://linear.app/workbench"],
      ["Linear Code", "https://linear.app/code"],
      ["Reviews", "https://linear.app/reviews"],
    ],
  },
  {
    label: "Resources",
    items: [
      ["Documentation", "https://linear.app/docs"],
      ["Customer stories", "https://linear.app/customers"],
      ["Blog", "https://linear.app/now"],
      ["Developers", "https://linear.app/developers"],
    ],
  },
];

function LinearMark({ small = false }: { small?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={small ? "linear-mark linear-mark-small" : "linear-mark"}
      viewBox="0 0 40 40"
      fill="none"
    >
      <circle cx="20" cy="20" r="19" fill="url(#linear-mark-fill)" />
      <path
        d="M8.8 23.1 16.9 31.2a15.9 15.9 0 0 1-8.1-8.1Zm-1.5-7.4 17 17a15.7 15.7 0 0 1-4.6-.2L7.1 19.9a15.7 15.7 0 0 1 .2-4.2Zm2.4-5.2 19.8 19.8a15.8 15.8 0 0 1-3.3 1.7L8 11.3a15.8 15.8 0 0 1 1.7-.8Zm5.6-3 20.2 20.2a15.8 15.8 0 0 1-2.3 2.7L12.6 9.5a15.8 15.8 0 0 1 2.7-2Zm6.7-1 15.2 15.2a15.7 15.7 0 0 1-.8 4L18 7.4a15.7 15.7 0 0 1 4-.9Zm5.7 1.1a16 16 0 0 1 8.2 8.2L27.7 7.6Z"
        fill="#08090A"
      />
      <defs>
        <linearGradient id="linear-mark-fill" x1="6" y1="4" x2="35" y2="37">
          <stop stopColor="#F7F8F8" />
          <stop offset="1" stopColor="#C7C9CC" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ArrowLink({ children, href }: { children: ReactNode; href: string }) {
  return (
    <a className="linear-arrow-link" href={href}>
      {children}
      <ArrowUpRight aria-hidden="true" size={14} />
    </a>
  );
}

function AssetImage({ assetKey, className = "" }: { assetKey: keyof typeof assets; className?: string }) {
  const asset = assets[assetKey];
  return (
    <picture className={`linear-asset-picture asset-${assetKey} ${className}`}>
      <source media="(max-width: 640px)" srcSet={asset.mobile} />
      <Image
        src={asset.desktop}
        alt={asset.alt}
        width={asset.desktopWidth}
        height={asset.desktopHeight}
        className="linear-asset-image"
        sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 672px"
        unoptimized
      />
    </picture>
  );
}

function Header() {
  return (
    <header className="linear-header">
      <a className="linear-announcement" href="https://linear.app/workbench">
        <span className="announcement-mobile-title">The new Linear</span>
        <span className="announcement-desktop-title">Introducing the new Linear</span>
        <span className="announcement-divider">—</span>
        <span className="announcement-copy">The place where your team builds.</span>
        <span className="announcement-action">Learn more <ArrowRight size={13} /></span>
      </a>
      <div className="linear-nav-wrap">
        <a className="linear-brand" href="#top" aria-label="Linear home">
          <LinearMark />
          <span>Linear</span>
        </a>
        <nav className="linear-nav-desktop" aria-label="Main navigation">
          {navGroups.map((group) => (
            <a className="nav-plain" href={group.items[0][1]} key={group.label}>{group.label}</a>
          ))}
          <a className="nav-plain" href="https://linear.app/pricing">Pricing</a>
          <a className="nav-plain" href="https://linear.app/customers">Customers</a>
        </nav>
        <div className="linear-nav-actions">
          <a className="login-link" href="https://linear.app/login">Log in</a>
          <a className="button button-small button-light" href="https://linear.app/signup">Sign up</a>
        </div>
      </div>
    </header>
  );
}

function HeroPreview() {
  const tabs = ["Overview", "Activity", "Signals", "Issues"];
  return (
    <div className="hero-preview-shell" aria-label="Illustrative Linear product interface">
      <div className="preview-feature-banner"><span className="announcement-pill">New</span><span>Workbench</span></div>
      <div className="preview-topbar">
        <div className="preview-breadcrumb"><span className="workspace-glyph">L</span><span>Product</span><span className="slash">/</span><span>Trip summary</span></div>
        <div className="preview-window-actions"><span /><span /><span /></div>
      </div>
      <div className="preview-workspace">
        <aside className="preview-sidebar">
          <div className="preview-workspace-name"><LinearMark small /><span>Acme Inc.</span><ChevronDown size={12} /></div>
          <div className="preview-side-search"><Search size={12} /> Search</div>
          <div className="preview-nav-item"><Command size={12} /> My issues</div>
          <div className="preview-nav-item"><Check size={12} /> Inbox <span className="side-count">3</span></div>
          <p className="preview-side-label">Workspace</p>
          <div className="preview-side-selected"><span className="side-project-dot" /> Product</div>
          <div className="preview-nav-item indent"><GitBranch size={12} /> Projects</div>
          <div className="preview-nav-item indent"><Sparkles size={12} /> Initiatives</div>
        </aside>
        <div className="preview-main">
          <div className="preview-toolbar">
            <div className="preview-tabs" aria-label="Trip summary preview">
              {tabs.map((tab) => <span key={tab} className={tab === "Overview" ? "is-active" : ""}>{tab}</span>)}
            </div>
            <MoreHorizontal className="preview-toolbar-more" size={15} />
          </div>
          <div className="preview-issue-heading"><span className="issue-icon">↗</span><span>Trip summary</span><MoreHorizontal size={15} /></div>
          <p className="preview-issue-subtitle">Improvements to the trip summary card while en-route</p>
          <div className="preview-metadata"><span className="status-chip"><span /> In Progress</span><span className="priority-chip"><ArrowUpRight size={11} /> High</span><span className="assignee-chip"><span className="avatar-dot">K</span> karri</span><span className="more-chip">•••</span></div>
          <div className="preview-details-grid">
            <div className="preview-details-copy">
              <span className="preview-detail-label">Resources</span>
              <div className="preview-card-mini"><span className="mini-doc-icon">≡</span><span>Trip summary feedback</span></div>
              <span className="preview-detail-label">Description</span>
              <p>The trip summary is the last thing a rider sees. There’s no obvious way to flag a problem.</p>
              <div className="preview-inline-comment"><MessageCircle size={12} /> Add a comment…</div>
            </div>
            <div className="preview-activity-card">
              <div className="activity-head"><span className="avatar-dot avatar-purple">M</span><span>morgan</span><span>2h</span></div>
              <p>I’ve added the latest customer feedback to this issue.</p>
              <div className="activity-reaction">↗ <span>2</span></div>
            </div>
          </div>
          <div className="preview-bottom-status"><span>Updated just now</span><span>⌘ K</span></div>
        </div>
      </div>
      <div className="preview-reflection" />
    </div>
  );
}

function Hero() {
  return (
    <section className="linear-hero" id="top">
      <div className="hero-copy">
        <h1>Where your teams plan,<br className="hero-mobile-break" /><br className="hero-desktop-break" />build, and review software</h1>
        <div className="hero-actions">
          <a className="button button-light" href="https://linear.app/signup">Get started <ArrowRight size={15} /></a>
          <a className="button button-dark" href="https://linear.app/contact/sales">Contact sales <ArrowUpRight size={14} /></a>
        </div>
        <p>The product development system for teams and agents</p>
      </div>
      <HeroPreview />
    </section>
  );
}

function CustomerLogos() {
  return (
    <section className="customer-logos" aria-label="Linear customers">
      <p>Powering more than <strong>50,000</strong> companies</p>
      <div className="logo-row">
        <span className="wordmark-openai"><Sparkles size={18} /> OpenAI</span>
        <span className="wordmark-vercel"><span className="vercel-triangle" /> Vercel</span>
        <span className="wordmark-eleven">◉ ElevenLabs</span>
        <span className="wordmark-salesforce">salesforce</span>
        <span className="wordmark-figma"><i /><i /><i /><i /><i /> <b>Figma</b></span>
        <span className="wordmark-coinbase">coinbase</span>
        <span className="wordmark-ramp">ramp</span>
      </div>
    </section>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="section-heading">
      <h2>{title}{subtitle && <><br /><span>{subtitle}</span></>}</h2>
    </div>
  );
}

function FoundationSection() {
  const stages = ["Intake", "Plan", "Build", "Review"];
  return (
    <section className="linear-section foundation-section" id="foundation">
      <SectionHeading title="Build on a shared foundation." subtitle="Structured context for your software factory." />
      <div className="stage-switcher" aria-label="Product workflow stages">
        {stages.map((item, index) => (
          <span key={item} className={index === 0 ? "is-active" : ""}><span className="stage-index">0{index + 1}</span>{item}</span>
        ))}
      </div>
      <div className="foundation-grid">
        <article className="foundation-card">
          <AssetImage assetKey="signals" />
          <div className="foundation-card-copy"><span className="card-kicker">Beta</span><h3>Signals.</h3><p>Understand what your customers actually want.</p><ArrowLink href="https://linear.app/signals">Explore Signals</ArrowLink></div>
        </article>
        <article className="foundation-card">
          <AssetImage assetKey="documents" />
          <div className="foundation-card-copy"><h3>Documents.</h3><p>Turn ideas into concrete specs, PRDs, and shared context.</p><ArrowLink href="https://linear.app/documents">Explore Documents</ArrowLink></div>
        </article>
      </div>
      <div className="hierarchy-card">
        <div className="hierarchy-copy"><span className="card-kicker">Everything connected</span><h3>Issues, projects,<br />initiatives.</h3><p>A clear hierarchy to organize product work.</p></div>
        <div className="hierarchy-visual" aria-hidden="true"><div className="hierarchy-orbit orbit-one" /><div className="hierarchy-orbit orbit-two" /><div className="hierarchy-node node-center"><LinearMark small /><span>Product vision</span></div><div className="hierarchy-node node-left"><span className="mini-dot violet" />Project Atlas</div><div className="hierarchy-node node-right"><span className="mini-dot blue" />Launch mobile</div><div className="hierarchy-node node-bottom"><span className="mini-dot orange" />ENG-893 Improve onboarding</div><div className="hierarchy-line line-left" /><div className="hierarchy-line line-right" /><div className="hierarchy-line line-down" /></div>
      </div>
    </section>
  );
}

function AiSection() {
  return (
    <section className="linear-section ai-section" id="ai">
      <SectionHeading title="The best place to build with AI." subtitle="Start, steer, and review agent work." />
      <div className="ai-grid">
        <article className="ai-feature-card">
          <AssetImage assetKey="workbench" />
          <div className="ai-card-copy"><span className="card-kicker">Beta · Workbench</span><h3>A cloud IDE for all your agents.</h3><p>A single focused interface to start, steer, and review agent work.</p><ArrowLink href="https://linear.app/workbench">Explore Workbench</ArrowLink></div>
        </article>
        <article className="ai-feature-card">
          <AssetImage assetKey="code" />
          <div className="ai-card-copy"><h3>Linear Code. A cloud coding agent that already knows the work.</h3><ArrowLink href="https://linear.app/code">Explore Linear Code</ArrowLink></div>
        </article>
      </div>
      <Testimonial quote="With Linear’s context and coordination layer, we see our productivity materially improving." name="Chintan Turakhia" role="Coinbase" tone="plain" />
    </section>
  );
}

type Quote = { quote: string; name: string; role: string; tone: "plain" | "blue" };

function Testimonial({ quote, name, role, tone }: Quote) {
  return <div className={`testimonial testimonial-${tone}`}><span className="quote-mark">“</span><blockquote>{quote}</blockquote><div className="testimonial-person"><span className="person-avatar">{name.slice(0, 1)}</span><span><strong>{name}</strong><small>{role}</small></span></div></div>;
}

function ReviewSection() {
  return (
    <section className="linear-section review-section" id="reviews">
      <SectionHeading title="Review more than just code." subtitle="Understand what’s changed and why." />
      <div className="review-grid">
        <article className="review-card"><AssetImage assetKey="reviewAgent" /><div className="review-card-copy"><span className="card-kicker">Beta</span><h3>Review Agent.</h3><p>Go beyond code. Automatically review changes against the original intent and work behind it.</p><ArrowLink href="https://linear.app/reviews">Explore Review Agent</ArrowLink></div></article>
        <article className="review-card"><AssetImage assetKey="reviewDiffs" /><div className="review-card-copy"><h3>Guided Reviews &amp; Diffs.</h3><p>A clear path through complex changes, with the issues and discussions behind them.</p><ArrowLink href="https://linear.app/reviews">Explore reviews</ArrowLink></div></article>
      </div>
      <Testimonial quote="Linear Reviews have actually been life changing. I can’t imagine any other way anymore." name="Armaan Aggarwal" role="Replit" tone="blue" />
    </section>
  );
}

function OperationsSection() {
  return (
    <section className="linear-section operations-section" id="operations">
      <SectionHeading title="Self-driving product operations." subtitle="Automate recurring workstreams." />
      <div className="operations-grid">
        <article className="operations-card operations-autopilot"><AssetImage assetKey="autopilot" /><div className="operations-copy"><span className="card-kicker">Coming soon</span><h3>Autopilot.</h3><p>Ready-made workflows for triage, projects, and code review that keep work moving.</p><ArrowLink href="https://linear.app/agents">See what’s coming</ArrowLink></div></article>
        <article className="operations-card"><AssetImage assetKey="automations" /><div className="operations-copy"><h3>Automations.</h3><p>Run routine work across Linear and Slack, on a schedule or based on triggers.</p><ArrowLink href="https://linear.app/docs/automations">Explore automations</ArrowLink></div></article>
      </div>
    </section>
  );
}

function PlatformSection() {
  const links = [
    { icon: "✳", title: "Integrations", copy: "Connect tools like Slack, GitHub, Figma, and Sentry to bring user feedback, conversations, and technical context into Linear.", href: "https://linear.app/integrations" },
    { icon: "⌘", title: "Linear MCP", copy: "Take your context anywhere and provide your AI tools with secure access to your issues, projects, initiatives and more.", href: "https://linear.app/docs/mcp" },
    { icon: "⌁", title: "Developer platform", copy: "Build your own apps and agents on top of the Linear platform using the GraphQL API and TypeScript SDK.", href: "https://linear.app/developers" },
  ];
  return (
    <section className="linear-section platform-section" id="platform">
      <SectionHeading title="A platform you can build on" />
      <div className="platform-grid">{links.map((item) => <a className="platform-card" href={item.href} key={item.title}><span className="platform-icon">{item.icon}</span><h3>{item.title}</h3><p>{item.copy}</p><span className="platform-more">Learn more <ArrowRight size={14} /></span></a>)}</div>
    </section>
  );
}

const footerGroups = [
  { title: "Core product", links: [["Signals", "https://linear.app/signals"], ["Documents", "https://linear.app/documents"], ["Workbench", "https://linear.app/workbench"], ["Linear Code", "https://linear.app/code"], ["Agent platform", "https://linear.app/agents"], ["Reviews", "https://linear.app/reviews"], ["Insights", "https://linear.app/insights"]] },
  { title: "Features", links: [["Linear Asks", "https://linear.app/asks"], ["Mobile", "https://linear.app/mobile"], ["Security", "https://linear.app/security"], ["Integrations", "https://linear.app/integrations"], ["Pricing", "https://linear.app/pricing"], ["Changelog", "https://linear.app/changelog"]] },
  { title: "Company", links: [["About", "https://linear.app/about"], ["Customers", "https://linear.app/customers"], ["Careers", "https://linear.app/careers"], ["Blog", "https://linear.app/now"], ["Method", "https://linear.app/method"], ["Quality", "https://linear.app/quality"], ["Brand", "https://linear.app/brand"]] },
  { title: "Resources", links: [["Switch", "https://linear.app/switch"], ["Download", "https://linear.app/download"], ["Documentation", "https://linear.app/docs"], ["Developers", "https://linear.app/developers"], ["Status", "https://linearstatus.com/"], ["Enterprise", "https://linear.app/enterprise"], ["Startups", "https://linear.app/startups"]] },
  { title: "Connect", links: [["Contact us", "https://linear.app/contact"], ["Community", "https://linear.app/join-slack"], ["X (Twitter)", "https://x.com/linear"], ["GitHub", "https://github.com/linear"], ["YouTube", "https://www.youtube.com/@linear"]] },
  { title: "Legal", links: [["Privacy", "https://linear.app/privacy"], ["Terms", "https://linear.app/terms"], ["Other Policies", "https://linear.app/legal"], ["DPA", "https://linear.app/dpa"], ["AUP", "https://linear.app/legal/aup"]] },
];

function ClosingSection() {
  return (
    <section className="linear-closing">
      <div className="closing-orb" aria-hidden="true"><div className="orb-ring ring-a" /><div className="orb-ring ring-b" /><div className="orb-core"><LinearMark /></div></div>
      <h2>Built for the future.<br />Available today.</h2>
      <div className="closing-actions"><a className="button button-light" href="https://linear.app/signup">Get started <ArrowRight size={15} /></a><a className="button button-dark" href="https://linear.app/contact/sales">Talk to sales <ArrowUpRight size={14} /></a></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="linear-footer">
      <div className="footer-top"><a className="linear-brand footer-brand" href="#top"><LinearMark /><span>Linear</span></a><div className="footer-groups">{footerGroups.map((group) => <div className="footer-group" key={group.title}><h3>{group.title}</h3>{group.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>)}</div></div>
      <div className="footer-bottom"><span>© 2026 Linear</span><a href="https://linear.app/privacy">Privacy</a><a href="https://linear.app/terms">Terms</a><a href="#top" className="back-to-top">Back to top <ArrowDown size={13} /></a></div>
      <p className="educational-note">Independent educational recreation · Not affiliated with Linear</p>
    </footer>
  );
}

export default function LinearHome() {
  return (
    <main className="linear-site">
      <Header />
      <Hero />
      <CustomerLogos />
      <FoundationSection />
      <AiSection />
      <ReviewSection />
      <OperationsSection />
      <PlatformSection />
      <ClosingSection />
      <Footer />
    </main>
  );
}
