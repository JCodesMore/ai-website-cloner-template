"use client";

import { ChevronDown, LoaderCircle, Search } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import { saveSeo } from "@/app/admin/actions";
import type { SeoEntry } from "@/lib/server/seo";
import { cn } from "@/lib/utils";
import { Badge, buttonClass, Field, inputClass } from "./ui";

// Rough limits Google shows in results before cutting text off.
const TITLE_LIMIT = 60;
const DESCRIPTION_LIMIT = 160;

const SITE = "showlanka.com";
const groups: SeoEntry["group"][] = ["Pages", "Tours", "Travel news"];

export function SeoEditor({ entries }: { entries: SeoEntry[] }) {
  const [query, setQuery] = useState("");
  const [onlyCustom, setOnlyCustom] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter(
      (e) =>
        (!onlyCustom || e.title || e.description) &&
        (!q || [e.label, e.path, e.title, e.description, e.defaults.title].some((s) => s.toLowerCase().includes(q))),
    );
  }, [entries, query, onlyCustom]);
  const customCount = entries.filter((e) => e.title || e.description).length;

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative sm:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search pages…" aria-label="Search pages" className={`${inputClass} pl-9`} />
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" className="size-4 accent-[#0057a7]" checked={onlyCustom} onChange={(e) => setOnlyCustom(e.target.checked)} />
          Only pages with custom SEO ({customCount})
        </label>
      </div>

      <div className="space-y-6">
        {groups.map((group) => {
          const list = visible.filter((e) => e.group === group);
          if (!list.length) return null;
          return (
            <section key={group}>
              <h2 className="mb-2 text-sm font-semibold text-slate-700">
                {group} <span className="font-normal text-slate-400">{list.length}</span>
              </h2>
              <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                {list.map((e) => (
                  <SeoRow key={e.path} entry={e} open={open === e.path} onToggle={() => setOpen(open === e.path ? null : e.path)} />
                ))}
              </ul>
            </section>
          );
        })}
        {!visible.length && <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">No pages match.</p>}
      </div>
    </>
  );
}

function Counter({ value, limit }: { value: string; limit: number }) {
  const n = value.length;
  return <span className={cn("tabular-nums", n > limit ? "text-amber-700" : "text-slate-400")}>{n} / ~{limit}</span>;
}

function SeoRow({ entry, open, onToggle }: { entry: SeoEntry; open: boolean; onToggle: () => void }) {
  const [title, setTitle] = useState(entry.title);
  const [description, setDescription] = useState(entry.description);
  const [saved, setSaved] = useState({ title: entry.title, description: entry.description });
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  const dirty = title !== saved.title || description !== saved.description;
  const custom = Boolean(saved.title || saved.description);
  const shownTitle = title.trim() || entry.defaults.title;
  const shownDescription = description.trim() || entry.defaults.description;

  const save = (t: string, d: string) =>
    start(async () => {
      const res = await saveSeo(entry.path, t, d);
      if (res.ok) {
        setTitle(t.trim());
        setDescription(d.trim());
        setSaved({ title: t.trim(), description: d.trim() });
        setMessage({ ok: true, text: t.trim() || d.trim() ? "Saved. The live page now uses this." : "Reset to the built-in text." });
      } else setMessage({ ok: false, text: res.error });
    });

  return (
    <li>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-slate-50">
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-1.5">
            <span className="font-medium text-slate-900">{entry.label}</span>
            {custom && <Badge tone="blue">Custom</Badge>}
            {entry.hidden && <Badge tone="amber">Hidden</Badge>}
          </span>
          <span className="mt-0.5 block truncate text-xs text-slate-500">
            {entry.path} · {saved.title || entry.defaults.title}
          </span>
        </span>
        <ChevronDown className={cn("mt-1 size-4 shrink-0 text-slate-400 transition", open && "rotate-180")} />
      </button>

      {open && (
        <div className="grid gap-5 border-t border-slate-100 bg-slate-50/60 px-4 py-4 lg:grid-cols-2">
          <div className="space-y-4">
            <Field label="Meta title" hint={<>Leave empty to use the built-in title. <Counter value={shownTitle} limit={TITLE_LIMIT} /></>}>
              <textarea rows={3} className={inputClass} value={title} placeholder={entry.defaults.title} onChange={(e) => setTitle(e.target.value)} />
            </Field>
            <Field
              label="Meta description"
              hint={<>Leave empty to use the built-in description. <Counter value={shownDescription} limit={DESCRIPTION_LIMIT} /></>}
            >
              <textarea rows={4} className={inputClass} value={description} placeholder={entry.defaults.description || "No built-in description"} onChange={(e) => setDescription(e.target.value)} />
            </Field>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className={buttonClass.primary} disabled={!dirty || pending} onClick={() => save(title, description)}>
                {pending && <LoaderCircle className="size-4 animate-spin" />}
                Save
              </button>
              {custom && (
                <button type="button" className={buttonClass.secondary} disabled={pending} onClick={() => save("", "")}>
                  Use built-in text
                </button>
              )}
              <a href={entry.path} target="_blank" rel="noopener" className={buttonClass.ghost}>
                View page
              </a>
              {message && <span className={cn("text-sm", message.ok ? "text-emerald-700" : "text-red-700")}>{message.text}</span>}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-sm font-medium text-slate-700">Google preview</p>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="truncate text-xs text-slate-600">
                {SITE}
                {entry.path === "/" ? "" : ` › ${entry.path.slice(1)}`}
              </p>
              <p className="mt-1 line-clamp-1 text-lg leading-snug text-[#1a0dab]">{shownTitle}</p>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">{shownDescription || "Google will pick text from the page."}</p>
            </div>
            <p className="mt-2 text-xs text-slate-500">Approximate: Google may shorten or rewrite titles and descriptions.</p>
          </div>
        </div>
      )}
    </li>
  );
}
