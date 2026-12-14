// Built-in meta titles and descriptions. The admin's SEO page can override any of them
// per page (stored in Supabase table page_seo); these are used when no override exists.
import { tourIntro } from "../subpage-parts";
import { aboutPage, bonanzaPage, contactPage, faqPage, gurusPage, storiesPage, termsPage, toursPage } from "./pages";
import type { NewsItem, Tour } from "./types";

export type SeoText = { title: string; description: string };

export const STATIC_SEO: ({ path: string; label: string } & SeoText)[] = [
  {
    path: "/",
    label: "Home",
    title:
      "Upto 18% OFF Sri Lanka Holiday Packages | Plan Your Sri Lanka Holiday With Local Tour Experts: Private Tours, Custom Itineraries, Wildlife Safaris, Cultural Adventures and Beach Escapes for Every Traveler | Show Lanka Tours",
    description:
      "Show Lanka Tours: Top Tour Operators Sri Lanka. Experience customized tour packages, private guides, and exceptional service. Embark on a Sri Lankan adventure with us.",
  },
  { path: "/sri-lanka-tours", label: "Sri Lanka tours", title: toursPage.seoTitle, description: toursPage.description },
  { path: "/about", label: "About", title: aboutPage.seoTitle, description: aboutPage.description },
  { path: "/meet-your-travel-gurus", label: "Meet your travel gurus", title: gurusPage.seoTitle, description: gurusPage.description },
  { path: "/real-traveler-stories", label: "Real traveler stories", title: storiesPage.seoTitle, description: storiesPage.description },
  {
    path: "/news-offers",
    label: "News & offers",
    title:
      "Sri Lanka Travel News and Holiday Offers: Local Insights, Seasonal Ideas and Practical Tips for Your Next Island Adventure | Show Lanka Tours",
    description: "Sri Lanka tourism news and travel updates from Show Lanka Tours.",
  },
  { path: "/sweet-bonanza", label: "Sweet bonanza", title: bonanzaPage.seoTitle, description: bonanzaPage.description },
  { path: "/faqs", label: "FAQs", title: faqPage.seoTitle, description: faqPage.description },
  { path: "/contact", label: "Contact", title: contactPage.seoTitle, description: contactPage.description },
  { path: "/terms-and-conditions", label: "Terms and conditions", title: termsPage.seoTitle, description: termsPage.description },
  {
    path: "/thank-you",
    label: "Thank you (after an enquiry)",
    title:
      "Thanks for Reaching Out to Show Lanka Tours | We Received Your Sri Lanka Holiday Enquiry and Our Local Team Will Be in Touch to Help Plan Your Trip",
    description: "",
  },
];

export const staticSeo = (path: string): SeoText => {
  const page = STATIC_SEO.find((p) => p.path === path);
  if (!page) throw new Error(`No built-in SEO text for ${path}`);
  return { title: page.title, description: page.description };
};

export const tourSeo = (tour: Tour): SeoText => ({
  title: `${tour.title} in Sri Lanka: Explore the Route, Discover the Highlights and Plan Your Holiday With Local Travel Support | Show Lanka Tours`,
  description: tourIntro(tour),
});

export const newsSeo = (item: NewsItem): SeoText => ({
  title: `Sri Lanka Travel News: ${item.title}. Find Destination Updates, Holiday Ideas and Local Insights for Planning Your Island Trip | Show Lanka Tours`,
  description: (item.summary.find((p) => !p.startsWith("## ")) ?? "").slice(0, 300),
});
