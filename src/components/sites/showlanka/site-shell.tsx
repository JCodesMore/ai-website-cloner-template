import "./showlanka.css";
import "./showlanka-pages.css";
import type { ReactNode } from "react";
import { Analytics } from "./analytics";
import { PageTransitions, Preloader } from "./page-effects";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { getMediaOverrides } from "@/lib/server/media";
import { MediaProvider } from "./media";

/** Chrome shared by every showlanka.com route: preloader, header, footer. */
export async function SiteShell({ children }: { children: ReactNode }) {
  const media = await getMediaOverrides();
  return (
    <MediaProvider value={media}>
    <div className="sl">
      <Preloader />
      <PageTransitions />
      <SiteHeader />
      <main id="main" className="site-main">
        {children}
      </main>
      <SiteFooter />
      <Analytics />
    </div>
    </MediaProvider>
  );
}
