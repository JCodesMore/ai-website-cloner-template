import { randomBytes } from "node:crypto";
import { isAdmin } from "@/lib/server/session";
import { createClient } from "@/lib/supabase/server";

const MAX_BYTES = 10 * 1024 * 1024;
const BUCKET = "media";

/** Recognise the image from its first bytes rather than trusting the browser's type. */
function sniff(b: Buffer): { ext: string; type: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", type: "image/jpeg" };
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { ext: "png", type: "image/png" };
  if (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") return { ext: "webp", type: "image/webp" };
  if (b.subarray(0, 3).toString() === "GIF") return { ext: "gif", type: "image/gif" };
  if (b.subarray(4, 12).toString() === "ftypavif") return { ext: "avif", type: "image/avif" };
  return null;
}

/** Admin image upload → Supabase Storage bucket "media" (public). Returns the public URL. */
export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Not signed in." }, { status: 401 });

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return Response.json({ error: "No file received." }, { status: 400 });
  if (file.size > MAX_BYTES) return Response.json({ error: "Images must be 10 MB or smaller." }, { status: 413 });

  const bytes = Buffer.from(await file.arrayBuffer());
  const kind = sniff(bytes);
  if (!kind) return Response.json({ error: "Use a JPG, PNG, WebP, GIF or AVIF image." }, { status: 415 });

  const now = new Date();
  const folder = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}`;
  const base =
    file.name
      .replace(/\.[^.]*$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 50) || "image";
  const key = `${folder}/${base}-${randomBytes(4).toString("hex")}.${kind.ext}`;

  const supabase = await createClient();
  const { error } = await supabase.storage.from(BUCKET).upload(key, bytes, {
    contentType: kind.type,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) {
    console.error("[upload]", error);
    return Response.json({ error: `Upload failed: ${error.message}` }, { status: 500 });
  }
  return Response.json({ url: supabase.storage.from(BUCKET).getPublicUrl(key).data.publicUrl });
}
