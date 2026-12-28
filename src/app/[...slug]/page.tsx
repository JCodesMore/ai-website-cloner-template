import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Content } from "v0-cms/react";
import WirecutterHeader from "@/components/sites/wirecutter/wirecutter-header";
import { cms } from "@/lib/cms";

type RouteParams = { slug: string[] };

function toRoutePath(slug: string[]) {
  return `/${slug.join("/")}/`;
}

async function getPage(routePath: string) {
  const pages = await cms.getEntries("pages");
  return pages.find(
    (page) => page.data.routePath === routePath && page.data.status === "published",
  );
}

export async function generateStaticParams() {
  const pages = await cms.getEntries("pages");
  return pages
    .filter((page) => page.data.status === "published")
    .map((page) => ({
      slug: page.data.routePath.split("/").filter(Boolean),
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const routePath = toRoutePath((await params).slug);
  const page = await getPage(routePath);
  if (!page) return {};

  return {
    title: `${page.title} | CasaSegura Medida`,
    description: page.data.description,
    alternates: { canonical: routePath },
  };
}

export default async function CasaSeguraPage({
  params,
  searchParams,
}: {
  params: Promise<RouteParams>;
  searchParams: Promise<{ query?: string }>;
}) {
  const routePath = toRoutePath((await params).slug);
  const page = await getPage(routePath);
  if (!page) notFound();

  const rawQuery = (await searchParams).query;
  const query = typeof rawQuery === "string" ? rawQuery.trim().slice(0, 120) : "";
  const matchingGuides = query
    ? (await cms.getEntries("pages")).filter((entry) => {
        const isGuide = entry.data.routePath.startsWith("/guias/");
        const content = `${entry.title} ${entry.data.description}`.toLocaleLowerCase("es");
        return isGuide && entry.data.status === "published" && content.includes(query.toLocaleLowerCase("es"));
      })
    : [];

  return (
    <div className="wirecutter-site casa-page" id="top">
      <WirecutterHeader />
      <main id="content">
        <div className="page-width casa-breadcrumb">
          <Link href="/">Inicio</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/guias/">Todas las guías</Link>
        </div>
        <div className="page-width casa-page-layout">
          <div className="image-space casa-page-image" role="img" aria-label="Espacio reservado para imágenes de la guía" />
          <article className="casa-article">
            <p className="eyebrow">CasaSegura Medida · Guía 2026</p>
            {routePath === "/guias/" && query ? (
              <section className="casa-prose guide-search-results" aria-live="polite">
                <h1>Resultados para “{query}”</h1>
                {matchingGuides.length ? (
                  <ul>
                    {matchingGuides.map((guide) => (
                      <li key={guide.slug}>
                        <Link href={guide.data.routePath}>{guide.title}</Link>
                        <p>{guide.data.description}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No encontramos guías con ese término. Prueba con “baño”, “café” o “humedad”.</p>
                )}
                <Link href="/guias/">Ver todas las guías</Link>
              </section>
            ) : (
              <Content markdown={page.body} className="casa-prose" />
            )}
            <p className="casa-source">Contenido copiado de la página publicada de CasaSegura Medida.</p>
          </article>
        </div>
      </main>
      <footer className="site-footer">
        <div className="page-width footer-content">
          <Link className="wordmark footer-wordmark" href="/" aria-label="CasaSegura Medida, inicio">
            <span className="wordmark-mark" aria-hidden="true">C</span>
            <span>CasaSegura Medida</span>
          </Link>
          <p>Medir primero. Comprar después.</p>
          <Link href="/metodo/">Nuestro método</Link>
        </div>
      </footer>
    </div>
  );
}
