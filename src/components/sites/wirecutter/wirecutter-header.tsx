"use client";

import { useState } from "react";
import { Menu, Search, X } from "lucide-react";

const sections = [
  { label: "Gifts", href: "#gifts" },
  { label: "Home & Garden", href: "#home-garden" },
  { label: "Kitchen", href: "#kitchen" },
  { label: "Health & Lifestyle", href: "#health" },
  { label: "Tech", href: "#tech" },
  { label: "Baby & Kid", href: "#baby-kid" },
  { label: "Style", href: "#style" },
  { label: "Deals", href: "#deals" },
  { label: "Wirecutter Store", href: "#store" },
];

function FinderSearch({ mobile = false }: { mobile?: boolean }) {
  return (
    <form className={`finder-search${mobile ? " finder-search-mobile" : ""}`} action="https://www.nytimes.com/search" method="get" role="search">
      <Search aria-hidden="true" className="finder-search-icon" />
      <label className="sr-only" htmlFor={mobile ? "finder-mobile" : "finder-desktop"}>
        Ask Wirecutter Finder
      </label>
      <input
        id={mobile ? "finder-mobile" : "finder-desktop"}
        name="query"
        type="search"
        placeholder={mobile ? "Ask Wirecutter Finder" : "Ask Wirecutter Finder   What’s a durable carry-on?"}
      />
      <button type="submit" aria-label="Search Wirecutter">
        <span className="sr-only">Search</span>
      </button>
    </form>
  );
}

export default function WirecutterHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="skip-link" href="#content">Skip to content</a>
      <div className="masthead page-width">
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <a className="wordmark" href="#top" aria-label="Wirecutter home">
          <span className="wordmark-mark" aria-hidden="true">W</span>
          <span>Wirecutter</span>
        </a>
        <FinderSearch />
        <div className="account-links">
          <a href="https://www.nytimes.com/subscription">Sign up</a>
          <a className="login-link" href="https://myaccount.nytimes.com/auth/login">Log in</a>
        </div>
        <a className="mobile-login" href="https://myaccount.nytimes.com/auth/login">Log in</a>
      </div>
      <nav className="category-nav page-width" aria-label="Wirecutter sections">
        {sections.map((section) => (
          <a href={section.href} key={section.label}>{section.label}</a>
        ))}
      </nav>
      <div className={`mobile-navigation${menuOpen ? " is-open" : ""}`} id="mobile-navigation" hidden={!menuOpen}>
        <nav aria-label="Mobile Wirecutter sections">
          {sections.map((section) => (
            <a href={section.href} key={section.label} onClick={() => setMenuOpen(false)}>{section.label}</a>
          ))}
        </nav>
      </div>
      <div className="mobile-search page-width"><FinderSearch mobile /></div>
    </header>
  );
}
