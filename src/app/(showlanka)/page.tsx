import type { Metadata } from "next";
import { ShowlankaHome } from "@/components/sites/showlanka/showlanka-home";
import { pageMetadata } from "@/lib/server/seo";

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata("/", undefined, { icons: { icon: "/sites/showlanka/images/favicon.ico" } });

export default function Home() {
  return <ShowlankaHome />;
}
