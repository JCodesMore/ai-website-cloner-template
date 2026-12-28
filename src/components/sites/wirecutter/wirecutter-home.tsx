import Link from "next/link";
import WirecutterHeader from "@/components/sites/wirecutter/wirecutter-header";

type Story = {
  title: string;
  detail?: string;
  date?: string;
  slug?: string;
};

const latestStories: Story[] = [
  { title: "Elevador de WC: medidas y altura 6, 10 o 15 cm", date: "CasaSegura", slug: "elevador-wc-medidas" },
  { title: "Barras de apoyo: sin taladrar o atornilladas", date: "CasaSegura", slug: "barras-ventosa-vs-atornilladas" },
  { title: "Andador: el ancho de puerta que decide si pasa", date: "CasaSegura", slug: "andador-ancho-puerta" },
];

const relatedStories = [
  { title: "¿Magnifica o Philips? El coste a 3 años", href: "/guias/magnifica-vs-philips-3300/" },
  { title: "Deshumidificadores: litros por metros cuadrados", href: "/guias/deshumidificador-tamano/" },
  { title: "Purificadores de aire: Wirecutter", href: "https://www.nytimes.com/wirecutter/" },
];

const quickGuides = [
  { title: "Elevador de WC", detail: "Mide la taza y la altura antes de elegir.", slug: "elevador-wc-medidas" },
  { title: "Cafeteras", detail: "Compara el coste a tres años, no solo el precio de compra.", slug: "magnifica-vs-philips-3300" },
  { title: "Deshumidificadores", detail: "Los litros nominales no son los litros de casa.", slug: "deshumidificador-tamano" },
];

const guideSections: { id: string; title: string; articles: Story[] }[] = [
  {
    id: "seguridad",
    title: "Seguridad en casa",
    articles: [
      { title: "Elevador de WC: medidas y altura 6, 10 o 15 cm", detail: "Comprueba las cotas de tu taza, la altura final y la carga publicada.", slug: "elevador-wc-medidas" },
      { title: "Barras de apoyo: sin taladrar o atornilladas", detail: "Distingue apoyo de equilibrio y fijación para cargar peso.", slug: "barras-ventosa-vs-atornilladas" },
      { title: "Andador: el ancho de puerta que decide si pasa", detail: "Resta el ancho del andador al paso libre real de tu puerta.", slug: "andador-ancho-puerta" },
    ],
  },
  {
    id: "cafe",
    title: "Café",
    articles: [
      { title: "Coste por taza de café: grano contra cápsulas", detail: "Cuentas con dosis, precios y mantenimiento desglosados.", slug: "coste-por-cafe" },
      { title: "De’Longhi Magnifica vs Philips 3300", detail: "Compara el coste a tres años y el sistema de leche.", slug: "magnifica-vs-philips-3300" },
      { title: "¿Cabe la cafetera en tu encimera?", detail: "Mide fondo, altura libre y el recorrido del depósito.", slug: "cafetera-encimera-medidas" },
    ],
  },
  {
    id: "humedad",
    title: "Humedad",
    articles: [
      { title: "Deshumidificador: litros por metros cuadrados", detail: "Calcula la capacidad orientativa según superficie y humedad.", slug: "deshumidificador-tamano" },
      { title: "Humedad en casa: condensación o filtración", detail: "Diagnostica el origen antes de comprar un aparato.", slug: "humedad-casa-diagnostico" },
      { title: "Códigos de error del deshumidificador", detail: "Consulta los códigos según marca, modelo y manual.", slug: "codigos-error-deshumidificador" },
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
    <aside className="latest-rail" aria-label="Las últimas guías">
      <ImageSpace className="rail-photo" />
      <a className="rail-feature" href="#feature">
        <strong>Menos ruido, más criterio. Est. 2026</strong>
        <span>22 guías, calculadoras con entradas editables y precios con fecha en cada ficha.</span>
      </a>
      <SectionRule>Las últimas guías</SectionRule>
      <ul className="latest-list">
        {latestStories.map((story) => (
          <li key={story.title}>
            <a href={story.slug ? `/guias/${story.slug}/` : "#latest"}><strong>{story.title}</strong><span>{story.date}</span></a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function HeroStory() {
  return (
    <article className="hero-story" id="feature">
      <a className="hero-image-link" href="#feature" aria-label="CasaSegura Medida: medir primero, comprar después">
        <div className="contact-sheet" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => <span className="image-space" key={index} />)}
        </div>
      </a>
      <div className="hero-copy">
        <h1><a href="#feature">Medir primero. Comprar después.</a></h1>
        <p className="byline">CasaSegura Medida · Guía 2026</p>
        <p className="hero-deck">Una casa más cómoda no empieza con una compra. Empieza con las preguntas correctas. Mide tu espacio, revisa los datos y elige lo que encaja.</p>
        <div className="related-block">
          <h2>Guías relacionadas</h2>
          <ul>
            {relatedStories.map((story) => <li key={story.title}><a href={story.href} target={story.href.startsWith("http") ? "_blank" : undefined} rel={story.href.startsWith("http") ? "noreferrer" : undefined}>{story.title}</a></li>)}
          </ul>
        </div>
      </div>
    </article>
  );
}

function DealsRail() {
  return (
    <aside className="deals-rail" id="deals" aria-label="Guías para empezar">
      <SectionRule>Empieza por medir</SectionRule>
      <p className="rail-intro">Tres decisiones, tres medidas para comprar con criterio.</p>
      <ul className="deal-list">
        {quickGuides.map((guide) => (
          <li className="deal-item" key={guide.title}>
            <a href={`/guias/${guide.slug}/`} className="deal-image-link" aria-label={`Abrir guía: ${guide.title}`}><ImageSpace className="deal-image" /></a>
            <a href={`/guias/${guide.slug}/`} className="deal-title">{guide.title}</a>
            <p className="deal-price">{guide.detail}</p>
            <p className="deal-shipping"><a href={`/guias/${guide.slug}/`}>Leer la guía ↗</a></p>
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
        <a href={`/categoria/${id}/`} className="see-all">Ver todas <span aria-hidden="true">›</span></a>
      </div>
      <div className="guide-grid">
        {articles.map((article) => (
          <article className="guide-card" key={article.title}>
            <a href={article.slug ? `/guias/${article.slug}/` : `/categoria/${id}/`} className="guide-image-link" aria-label={article.title}><ImageSpace className="guide-image" /></a>
            <div className="guide-card-copy">
              <p className="eyebrow">Guía CasaSegura Medida</p>
              <h3><a href={article.slug ? `/guias/${article.slug}/` : `/categoria/${id}/`}>{article.title}</a></h3>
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
        <p className="eyebrow">Menos ruido, más criterio</p>
        <h2 id="gift-finder-title">Dos preguntas. Un buen comienzo.</h2>
        <p>Encuentra una guía para lo que quieres mejorar en casa: baño y movilidad, café o humedad.</p>
      </div>
      <form action="/guias/" method="get" role="search" className="gift-finder-form">
        <label htmlFor="gift-query">¿Qué te gustaría mejorar?</label>
        <div className="gift-input-wrap">
          <input id="gift-query" name="query" type="search" placeholder="Por ejemplo: ancho de puerta, café, humedad…" />
          <button type="submit" aria-label="Encontrar una guía">Ver guías <span aria-hidden="true">›</span></button>
        </div>
        <p>Guías con medidas y entradas editables.</p>
      </form>
    </section>
  );
}

function NewsletterBand() {
  return (
    <section className="newsletter-band" id="store">
      <div>
        <p className="eyebrow">Gratis · Imprimible</p>
        <h2>La lista de medidas antes de comprar.</h2>
        <p>WC, puerta, plato de ducha, cama y humedad: mide con calma y compra solo lo que encaja.</p>
      </div>
      <Link className="newsletter-link" href="/lista-de-medidas/">Ver e imprimir la lista <span aria-hidden="true">›</span></Link>
    </section>
  );
}

export default function WirecutterHome() {
  return (
    <div className="wirecutter-site" id="top">
      <WirecutterHeader />
      <main id="content">
        <div className="disclosure page-width">
          <p>Precios con fecha, medidas claras y método declarado en cada guía. <Link href="/metodo/">Así trabajamos <span aria-hidden="true">›</span></Link></p>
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
              <SectionRule>Más de Wirecutter</SectionRule>
              <a href="https://www.nytimes.com/wirecutter/" className="see-all" target="_blank" rel="noreferrer">Todas las guías <span aria-hidden="true">›</span></a>
            </div>
            <div className="guide-grid latest-cards">
              {[
                { title: "Los mejores purificadores de aire", detail: "Wirecutter señala que los modelos de lujo no rinden necesariamente mejor." },
                { title: "Los mejores frigoríficos: espacio y funciones", detail: "Una guía de Wirecutter para elegir entre modelos grandes y opciones sencillas." },
                { title: "Sillas de coche ligeras para viajar con niños", detail: "Wirecutter probó 25 sillas pensando en los viajes." },
                { title: "Los mejores sistemas Wi-Fi mesh", detail: "Una red mesh puede mejorar la cobertura en los rincones de casa." },
                { title: "Los mejores escurridores de platos", detail: "Wirecutter destaca el equilibrio entre capacidad y funciones." },
                { title: "Comederos para pájaros con cámara", detail: "Cámaras que capturan visitas y ayudan a identificar especies." },
              ].map((story) => (
                <article className="guide-card" key={story.title}>
                  <a href="https://www.nytimes.com/wirecutter/" className="guide-image-link" aria-label={`Abrir Wirecutter: ${story.title}`} target="_blank" rel="noreferrer"><ImageSpace className="guide-image" /></a>
                  <div className="guide-card-copy">
                    <p className="eyebrow">Wirecutter · Selección reciente</p>
                    <h3><a href="https://www.nytimes.com/wirecutter/" target="_blank" rel="noreferrer">{story.title}</a></h3>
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
          <Link className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark" aria-hidden="true">C</span><span>CasaSegura Medida</span></Link>
          <p>Medir primero. Comprar después.</p>
          <Link href="/metodo/">Nuestro método</Link>
        </div>
      </footer>
    </div>
  );
}
