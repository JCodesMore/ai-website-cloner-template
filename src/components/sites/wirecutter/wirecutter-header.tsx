"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";

const sections = [
  { label: "Home", href: "/" },
  { label: "Kitchen", href: "/#kitchen" },
  { label: "Home & Garden", href: "/#home-garden" },
  { label: "Tech", href: "/#tech" },
  { label: "Sleep", href: "/#sleep" },
  { label: "Style", href: "/#style" },
  { label: "Outdoors", href: "/#outdoors" },
  { label: "Travel", href: "/#travel" },
  { label: "Deals", href: "/#deals" },
];

function SearchForm({ mobile = false }: { mobile?: boolean }) {
  return (
    <form className={`finder-search${mobile ? " finder-search-mobile" : ""}`} action="/reviews/best-coffee-grinder/" method="get" role="search">
      <Search aria-hidden="true" className="finder-search-icon" />
      <label className="sr-only" htmlFor={mobile ? "wirecutter-mobile-search" : "wirecutter-search"}>Search Wirecutter</label>
      <input id={mobile ? "wirecutter-mobile-search" : "wirecutter-search"} name="query" type="search" placeholder={mobile ? "Search reviews" : "Search reviews, products, and more"} />
      <button type="submit" aria-label="Search reviews"><span className="sr-only">Search</span></button>
    </form>
  );
}

export default function WirecutterHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header wirecutter-header">
      <a className="skip-link" href="#content">Skip to content</a>
      <div className="masthead page-width">
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <Link className="wordmark" href="/" aria-label="Wirecutter home">Wirecutter</Link>
        <SearchForm />
        <div className="account-links"><Link href="/reviews/best-coffee-grinder/">Our picks</Link><Link className="login-link" href="/reviews/best-coffee-grinder/">Subscribe</Link></div>
        <Link className="mobile-login" href="/reviews/best-coffee-grinder/">Picks</Link>
      </div>
      <nav className="category-nav page-width" aria-label="Wirecutter sections">{sections.map((section) => <Link href={section.href} key={section.label}>{section.label}</Link>)}</nav>
      <div className={`mobile-navigation${menuOpen ? " is-open" : ""}`} id="mobile-navigation" hidden={!menuOpen}>
        <nav aria-label="Wirecutter sections">{sections.map((section) => <Link href={section.href} key={section.label} onClick={() => setMenuOpen(false)}>{section.label}</Link>)}</nav>
      </div>
      <div className="mobile-search page-width"><SearchForm mobile /></div>
    </header>
  );
}
