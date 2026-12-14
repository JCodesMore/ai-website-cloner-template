"use client";

/* eslint-disable @next/next/no-img-element */
import { ImagePlus, LoaderCircle, Search, Undo2 } from "lucide-react";
import { useMemo, useRef, useState, useTransition } from "react";
import { saveMedia } from "@/app/admin/actions";
import type { MediaGroup, MediaItem } from "@/lib/server/media";
import { cn } from "@/lib/utils";
import { uploadImage } from "./image-field";
import { Badge, buttonClass, inputClass } from "./ui";

type Filter = "all" | "missing" | "custom";

const effectiveAlt = (i: MediaItem) => i.alt || i.defaultAlt;

export function MediaEditor({ groups }: { groups: MediaGroup[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const all = groups.flatMap((g) => g.items);
  const counts = {
    all: all.length,
    missing: all.filter((i) => !effectiveAlt(i)).length,
    custom: all.filter((i) => i.src || i.alt).length,
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (i) =>
            (filter === "all" || (filter === "missing" ? !effectiveAlt(i) : Boolean(i.src || i.alt))) &&
            (!q || [g.title, i.path, i.alt, i.defaultAlt, ...i.usedOn].some((s) => s.toLowerCase().includes(q))),
        ),
      }))
      .filter((g) => g.items.length);
  }, [groups, query, filter]);

  const tabs: { value: Filter; label: string }[] = [
    { value: "all", label: "All images" },
    { value: "missing", label: "Missing alt text" },
    { value: "custom", label: "Changed here" },
  ];

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <nav className="flex gap-1 overflow-x-auto" aria-label="Filter images">
          {tabs.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setFilter(t.value)}
              aria-pressed={filter === t.value}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition",
                filter === t.value ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200" : "text-slate-600 hover:bg-white/70",
              )}
            >
              {t.label}
              <span className="text-xs text-slate-400 tabular-nums">{counts[t.value]}</span>
            </button>
          ))}
        </nav>
        <div className="relative md:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search page, tour or file…" aria-label="Search images" className={`${inputClass} pl-9`} />
        </div>
      </div>

      <div className="space-y-8">
        {visible.map((g) => (
          <section key={g.title}>
            <h2 className="mb-2 text-sm font-semibold text-slate-700">
              {g.title} <span className="font-normal text-slate-400">{g.items.length}</span>
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {g.items.map((item) => (
                <MediaCard key={item.path} item={item} />
              ))}
            </div>
          </section>
        ))}
        {!visible.length && <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">No images match.</p>}
      </div>
    </>
  );
}

function MediaCard({ item }: { item: MediaItem }) {
  const [src, setSrc] = useState(item.src);
  const [alt, setAlt] = useState(item.alt);
  const [saved, setSaved] = useState({ src: item.src, alt: item.alt });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const input = useRef<HTMLInputElement>(null);

  const dirty = src !== saved.src || alt.trim() !== saved.alt;
  const shownAlt = alt.trim() || item.defaultAlt;

  const persist = (s: string, a: string) =>
    start(async () => {
      const res = await saveMedia(item.path, s, a);
      if (res.ok) {
        setSrc(s);
        setAlt(a.trim());
        setSaved({ src: s, alt: a.trim() });
        setMessage({ ok: true, text: "Saved" });
      } else setMessage({ ok: false, text: res.error });
    });

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setMessage(null);
    try {
      setSrc(await uploadImage(file));
    } catch (e) {
      setMessage({ ok: false, text: e instanceof Error ? e.message : "Upload failed." });
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
      <div className="relative aspect-video bg-slate-100">
        <img src={src || item.path} alt="" loading="lazy" className="size-full object-cover" />
        <div className="absolute top-2 left-2 flex gap-1">
          {saved.src && <Badge tone="violet">Replaced</Badge>}
          {!shownAlt && <Badge tone="amber">No alt text</Badge>}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-3">
        <p className="truncate text-xs text-slate-500" title={item.usedOn.join("\n")}>
          {item.usedOn[0]}
          {item.usedOn.length > 1 && ` (+${item.usedOn.length - 1} more)`}
        </p>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-slate-700">Alt text</span>
          <input
            className={cn(inputClass, "py-1.5")}
            value={alt}
            maxLength={300}
            placeholder={item.defaultAlt || "Describe the image for search engines and screen readers"}
            onChange={(e) => setAlt(e.target.value)}
          />
        </label>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
          <button type="button" className={cn(buttonClass.secondary, "px-3 py-1.5")} disabled={busy || pending} onClick={() => input.current?.click()}>
            {busy ? <LoaderCircle className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
            Replace
          </button>
          {src && (
            <button type="button" className={buttonClass.ghost} disabled={pending} onClick={() => setSrc("")} title="Go back to the original image">
              <Undo2 className="size-4" /> Original
            </button>
          )}
          <button type="button" className={cn(buttonClass.primary, "ml-auto px-3 py-1.5")} disabled={!dirty || busy || pending} onClick={() => persist(src, alt)}>
            {pending && <LoaderCircle className="size-4 animate-spin" />}
            Save
          </button>
        </div>
        {message && <p className={cn("text-xs", message.ok ? "text-emerald-700" : "text-red-700")}>{message.text}</p>}
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" className="hidden" onChange={(e) => void pick(e.target.files?.[0])} />
      </div>
    </article>
  );
}
