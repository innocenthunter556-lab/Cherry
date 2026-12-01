"use client";

import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const STATUSES = ["new", "contacted", "quoted", "confirmed", "completed", "cancelled"] as const;

interface BookingRow {
  id: string;
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  event_type: string;
  event_date: string;
  guest_count: number;
  venue: string;
  location: string | null;
  food_preference: string;
  status: string;
  additional_requirements: string | null;
  selected_items: string[];
  created_at: string;
}

type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;

export function AdminBookings({ authedFetch }: { authedFetch: Fetcher }) {
  const [rows, setRows] = useState<BookingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await authedFetch("/api/admin/bookings");
    const json = await res.json();
    if (json.ok) setRows(json.rows);
    setLoading(false);
  }, [authedFetch]);

  useEffect(() => {
    void load();
  }, [load]);

  async function setStatus(id: string, status: string) {
    await authedFetch("/api/admin/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await load();
  }

  const visible = filter === "all" ? rows : rows.filter((r) => r.status === filter);

  return (
    <div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-3">
        {["all", ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "shrink-0 border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider",
              filter === s ? "border-gold bg-forest text-ivory" : "border-forest/20 bg-ivory text-forest/70",
            )}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="py-10 text-center text-ink/50">Loading…</p>
      ) : visible.length === 0 ? (
        <p className="py-10 text-center text-ink/50">No bookings in this view.</p>
      ) : (
        <div className="space-y-3">
          {visible.map((b) => (
            <div key={b.id} className="border border-gold/20 bg-ivory">
              <button
                className="flex w-full flex-wrap items-center gap-x-6 gap-y-1 p-4 text-left"
                onClick={() => setExpanded(expanded === b.id ? null : b.id)}
              >
                <span className="font-mono text-xs text-ink/50">{b.booking_code}</span>
                <span className="font-semibold text-forest">{b.customer_name}</span>
                <span className="capitalize text-ink/60">{b.event_type}</span>
                <span className="text-ink/60">{b.event_date}</span>
                <span className="text-ink/60">{b.guest_count} guests</span>
                <span className="ml-auto bg-leaf/15 px-2 py-0.5 text-xs font-semibold uppercase text-leaf-deep">
                  {b.status}
                </span>
              </button>
              {expanded === b.id && (
                <div className="border-t border-gold/20 p-4 text-sm">
                  <dl className="grid gap-2 sm:grid-cols-2">
                    <div><dt className="text-ink/50">Phone</dt><dd>{b.customer_phone}</dd></div>
                    {b.customer_email && <div><dt className="text-ink/50">Email</dt><dd>{b.customer_email}</dd></div>}
                    <div><dt className="text-ink/50">Venue</dt><dd>{b.venue}{b.location ? `, ${b.location}` : ""}</dd></div>
                    <div><dt className="text-ink/50">Food</dt><dd className="capitalize">{b.food_preference.replace("_", " ")}</dd></div>
                    {b.additional_requirements && (
                      <div className="sm:col-span-2"><dt className="text-ink/50">Requirements</dt><dd>{b.additional_requirements}</dd></div>
                    )}
                    {Array.isArray(b.selected_items) && b.selected_items.length > 0 && (
                      <div className="sm:col-span-2">
                        <dt className="text-ink/50">Custom dishes</dt>
                        <dd>{b.selected_items.join(", ")}</dd>
                      </div>
                    )}
                  </dl>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-ink/50">Set status:</span>
                    {STATUSES.map((s) => (
                      <button
                        key={s}
                        onClick={() => setStatus(b.id, s)}
                        disabled={s === b.status}
                        className={cn(
                          "border px-3 py-1 text-xs font-semibold uppercase tracking-wider",
                          s === b.status
                            ? "cursor-default border-gold bg-forest text-ivory"
                            : "border-forest/20 hover:border-gold/60",
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
