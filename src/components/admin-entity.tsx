"use client";

import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;

/** Generic JSON editor for admin entities — list rows, edit any field as JSON-safe inputs. */
export function AdminEntity({ entity, authedFetch }: { entity: string; authedFetch: Fetcher }) {
  const [rows, setRows] = useState<Array<Record<string, unknown>>>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await authedFetch(`/api/admin/${entity}`);
    const json = await res.json();
    if (json.ok) setRows(json.rows);
    setLoading(false);
  }, [authedFetch, entity]);

  useEffect(() => {
    void load();
  }, [load]);

  async function save(row: Record<string, unknown>, isNew: boolean) {
    setMessage(null);
    const res = await authedFetch(`/api/admin/${entity}`, {
      method: isNew ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
    });
    const json = await res.json();
    if (json.ok) {
      setMessage(isNew ? "Created." : "Saved.");
      setEditing(null);
      setCreating(false);
      await load();
    } else {
      setMessage(`Error: ${json.message}`);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this row permanently?")) return;
    const res = await authedFetch(`/api/admin/${entity}?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!json.ok) setMessage(`Error: ${json.message}`);
    await load();
  }

  const titleOf = (r: Record<string, unknown>) => {
    for (const key of ["name", "title", "slug", "key", "booking_code", "full_name", "quotation_code"]) {
      const v = r[key];
      if (typeof v === "string" && v) return v;
      if (v && typeof v === "object") {
        const en = (v as Record<string, string>).en;
        if (en) return en;
      }
    }
    return String(r.id ?? "row").slice(0, 12);
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink/60">{rows.length} rows</p>
        <button onClick={() => setCreating(true)} className="btn btn-forest !px-4 !py-2">
          + Add New
        </button>
      </div>
      {message && <p className="mt-3 text-sm text-forest">{message}</p>}

      {loading ? (
        <p className="py-10 text-center text-ink/50">Loading…</p>
      ) : (
        <div className="mt-4 divide-y divide-gold/10 border border-gold/20 bg-ivory">
          {rows.map((r) => (
            <div key={String(r.id ?? JSON.stringify(r))} className="flex items-center gap-4 p-3">
              <span className="min-w-0 flex-1 truncate font-medium text-forest">{titleOf(r)}</span>
              {"is_published" in r && (
                <span
                  className={cn(
                    "px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider",
                    r.is_published ? "bg-leaf/15 text-leaf-deep" : "bg-earth/10 text-earth",
                  )}
                >
                  {r.is_published ? "live" : "hidden"}
                </span>
              )}
              <button
                onClick={() => setEditing(r)}
                className="border border-forest/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider hover:border-gold/60"
              >
                Edit
              </button>
              <button
                onClick={() => remove(String(r.id))}
                className="border border-red-200 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-700 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          ))}
          {rows.length === 0 && <p className="p-6 text-center text-ink/45">Nothing here yet.</p>}
        </div>
      )}

      {(editing || creating) && (
        <RowEditor
          initial={editing ?? {}}
          isNew={creating}
          onCancel={() => {
            setEditing(null);
            setCreating(false);
          }}
          onSave={save}
        />
      )}
    </div>
  );
}

function RowEditor({
  initial,
  isNew,
  onCancel,
  onSave,
}: {
  initial: Record<string, unknown>;
  isNew: boolean;
  onCancel: () => void;
  onSave: (row: Record<string, unknown>, isNew: boolean) => void;
}) {
  const [text, setText] = useState(JSON.stringify(initial, null, 2));
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-forest-deep/80 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-2xl border border-gold/30 bg-ivory p-6">
        <h3 className="display text-2xl text-forest">{isNew ? "New row" : "Edit row"}</h3>
        <p className="mt-1 text-xs text-ink/50">
          Edit the JSON directly. Tri-lingual fields use {`{ "en": "…", "te": "…", "hi": "…" }`}.
        </p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={16}
          spellCheck={false}
          className="field mt-4 font-mono text-xs"
        />
        {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
        <div className="mt-4 flex justify-end gap-3">
          <button onClick={onCancel} className="btn btn-outline !border-forest/30 !text-forest">
            Cancel
          </button>
          <button
            onClick={() => {
              try {
                onSave(JSON.parse(text), isNew);
              } catch {
                setError("Invalid JSON — check commas and quotes.");
              }
            }}
            className="btn btn-gold"
          >
            {isNew ? "Create" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
