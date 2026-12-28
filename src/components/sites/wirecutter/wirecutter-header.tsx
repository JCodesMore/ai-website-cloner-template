"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";

const sections = [
  { label: "Inicio", href: "/" },
  { label: "Seguridad en casa", href: "/categoria/seguridad/" },
  { label: "Café", href: "/categoria/cafe/" },
  { label: "Humedad", href: "/categoria/humedad/" },
  { label: "Todas las guías", href: "/guias/" },
  { label: "Método", href: "/metodo/" },
  { label: "Datos", href: "/datos/" },
  { label: "Lista de medidas", href: "/lista-de-medidas/" },
];

function FinderSearch({ mobile = false }: { mobile?: boolean }) {
  return (
    <form className={`finder-search${mobile ? " finder-search-mobile" : ""}`} action="/guias/" method="get" role="search">
      <Search aria-hidden="true" className="finder-search-icon" />
      <label className="sr-only" htmlFor={mobile ? "finder-mobile" : "finder-desktop"}>
        Busca una guía de CasaSegura
      </label>
      <input
        id={mobile ? "finder-mobile" : "finder-desktop"}
        name="query"
        type="search"
        placeholder={mobile ? "Busca una guía" : "Busca una guía   ¿Qué medidas necesito?"}
      />
      <button type="submit" aria-label="Buscar guías de CasaSegura">
        <span className="sr-only">Buscar</span>
      </button>
    </form>
  );
}

export default function WirecutterHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="skip-link" href="#content">Saltar al contenido</a>
      <div className="masthead page-width">
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <Link className="wordmark" href="/" aria-label="CasaSegura Medida, inicio">
          <span className="wordmark-mark" aria-hidden="true">C</span>
          <span>CasaSegura Medida</span>
        </Link>
        <FinderSearch />
        <div className="account-links">
          <Link href="/metodo/">Nuestro método</Link>
          <Link className="login-link" href="/lista-de-medidas/">Medir ahora</Link>
        </div>
        <Link className="mobile-login" href="/lista-de-medidas/">Medir</Link>
      </div>
      <nav className="category-nav page-width" aria-label="Secciones de CasaSegura Medida">
        {sections.map((section) => (
          <Link href={section.href} key={section.label}>{section.label}</Link>
        ))}
      </nav>
      <div className={`mobile-navigation${menuOpen ? " is-open" : ""}`} id="mobile-navigation" hidden={!menuOpen}>
        <nav aria-label="Secciones de CasaSegura Medida">
          {sections.map((section) => (
            <Link href={section.href} key={section.label} onClick={() => setMenuOpen(false)}>{section.label}</Link>
          ))}
        </nav>
      </div>
      <div className="mobile-search page-width"><FinderSearch mobile /></div>
    </header>
  );
}
