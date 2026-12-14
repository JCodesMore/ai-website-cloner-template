import type { Metadata } from "next";
import { MediaEditor } from "@/components/admin/media-editor";
import { PageHeader } from "@/components/admin/ui";
import { adminMediaCatalog } from "@/lib/server/media";

export const metadata: Metadata = { title: "Images & alt text" };

export default async function ImagesPage() {
  const groups = await adminMediaCatalog();
  return (
    <>
      <PageHeader
        title="Images & alt text"
        description="Replace any image on the website and write its alt text. A change applies everywhere the image is used. Tour and article images can also be changed in their editors."
      />
      <MediaEditor groups={groups} />
    </>
  );
}
