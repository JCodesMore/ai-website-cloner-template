import type { Metadata } from "next";
import { SeoEditor } from "@/components/admin/seo-editor";
import { PageHeader } from "@/components/admin/ui";
import { adminSeoEntries } from "@/lib/server/seo";

export const metadata: Metadata = { title: "SEO" };

export default async function SeoPage() {
  const entries = await adminSeoEntries();
  return (
    <>
      <PageHeader
        title="SEO: titles & descriptions"
        description="The meta title and description search engines show for every page, tour and article. Click a page to edit it."
      />
      <SeoEditor entries={entries} />
    </>
  );
}
