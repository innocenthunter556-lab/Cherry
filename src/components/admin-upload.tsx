"use client";

import { useRef, useState } from "react";

type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;

const FOLDERS = ["food", "menu", "wedding", "corporate", "birthday", "gallery", "branding"];

export function AdminUpload({ authedFetch }: { authedFetch: Fetcher }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [folder, setFolder] = useState("food");
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<Array<{ name: string; url?: string; error?: string }>>([]);

  async function upload(files: FileList) {
    setBusy(true);
    const out: typeof results = [];
    for (const file of Array.from(files)) {
      const form = new FormData();
      form.set("file", file);
      form.set("folder", folder);
      try {
        const res = await authedFetch("/api/admin/upload", { method: "POST", body: form });
        const json = await res.json();
        out.push(json.ok ? { name: file.name, url: json.url } : { name: file.name, error: json.message });
      } catch {
        out.push({ name: file.name, error: "network error" });
      }
    }
    setResults((r) => [...out, ...r]);
    setBusy(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="max-w-2xl">
      <div className="border border-dashed border-gold/50 bg-ivory p-8 text-center">
        <p className="display text-2xl text-forest">Upload to catering-images</p>
        <p className="mt-2 text-sm text-ink/60">JPEG / PNG / WebP / AVIF, max 5 MB each. Multiple files allowed.</p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-ink/60" htmlFor="up-folder">
            Folder
          </label>
          <select
            id="up-folder"
            value={folder}
            onChange={(e) => setFolder(e.target.value)}
            className="field !w-auto !py-2"
          >
            {FOLDERS.map((f) => (
              <option key={f} value={f}>{f}/</option>
            ))}
          </select>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          className="mt-5 block w-full text-sm"
          onChange={(e) => e.target.files?.length && void upload(e.target.files)}
          disabled={busy}
        />
        {busy && <p className="mt-3 text-sm text-ink/50">Uploading…</p>}
      </div>

      {results.length > 0 && (
        <ul className="mt-6 space-y-2">
          {results.map((r, i) => (
            <li key={i} className="flex items-start justify-between gap-4 border border-gold/20 bg-ivory p-3 text-sm">
              <span className="font-medium text-forest">{r.name}</span>
              {r.url ? (
                <span className="break-all text-xs text-leaf-deep">{r.url}</span>
              ) : (
                <span className="text-xs text-red-700">{r.error}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-ink/50">
        Copy an uploaded URL into any menu item / gallery row via the other tabs.
      </p>
    </div>
  );
}
