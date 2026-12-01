"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getBrowserSupabase } from "@/lib/supabase-browser";
import { cn } from "@/lib/utils";
import { AdminBookings } from "./admin-bookings";
import { AdminEntity } from "./admin-entity";
import { AdminUpload } from "./admin-upload";

interface Stats {
  bookings: number;
  newBookings: number;
  customers: number;
  menuItems: number;
  packages: number;
  gallery: number;
  testimonials: number;
  pendingTestimonials: number;
}

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "bookings", label: "Bookings" },
  { id: "customers", label: "Customers" },
  { id: "menu-items", label: "Menu Items" },
  { id: "menu-categories", label: "Categories" },
  { id: "packages", label: "Packages" },
  { id: "gallery", label: "Gallery" },
  { id: "testimonials", label: "Reviews" },
  { id: "quotations", label: "Quotations" },
  { id: "payments", label: "Payments" },
  { id: "translations", label: "Translations" },
  { id: "site-settings", label: "Settings" },
  { id: "images", label: "Image Uploads" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function AdminDashboard() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<TabId>("overview");
  const [stats, setStats] = useState<Stats | null>(null);
  const [recent, setRecent] = useState<Array<Record<string, unknown>>>([]);

  const authedFetch = useCallback(
    async (url: string, init?: RequestInit) => {
      const res = await fetch(url, {
        ...init,
        headers: { Authorization: `Bearer ${token}`, ...(init?.headers ?? {}) },
      });
      return res;
    },
    [token],
  );

  useEffect(() => {
    (async () => {
      const supabase = getBrowserSupabase();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.replace("/admin/login");
        return;
      }
      const res = await fetch("/api/admin/me", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (!res.ok) {
        router.replace("/admin/login");
        return;
      }
      setToken(session.access_token);
      setChecking(false);
    })();
  }, [router]);

  useEffect(() => {
    if (!token) return;
    authedFetch("/api/admin/stats")
      .then((r) => r.json())
      .then((j) => {
        if (j.ok) {
          setStats(j.stats);
          setRecent(j.recentBookings);
        }
      })
      .catch(() => {});
  }, [token, authedFetch]);

  async function signOut() {
    await getBrowserSupabase().auth.signOut();
    router.replace("/admin/login");
  }

  if (checking) {
    return (
      <div className="grid min-h-[60vh] place-items-center pt-20">
        <p className="text-ink/50">Checking access…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige/50 pt-20">
      <div className="border-b border-gold/20 bg-forest-deep">
        <div className="container-x flex h-14 items-center justify-between">
          <p className="display text-xl text-ivory">
            Admin <span className="text-gold-light">Dashboard</span>
          </p>
          <button onClick={signOut} className="text-xs font-semibold uppercase tracking-widest text-ivory/70 hover:text-gold-light">
            Sign Out
          </button>
        </div>
      </div>

      <div className="container-x py-8">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "shrink-0 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all",
                tab === t.id
                  ? "border-gold bg-forest text-ivory"
                  : "border-forest/20 bg-ivory text-forest/70 hover:border-gold/50",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {tab === "overview" && (
            <div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <StatCard label="Total bookings" value={stats?.bookings} />
                <StatCard label="New enquiries" value={stats?.newBookings} highlight />
                <StatCard label="Customers" value={stats?.customers} />
                <StatCard label="Menu items" value={stats?.menuItems} />
                <StatCard label="Packages" value={stats?.packages} />
                <StatCard label="Gallery images" value={stats?.gallery} />
                <StatCard label="Reviews" value={stats?.testimonials} />
                <StatCard label="Pending reviews" value={stats?.pendingTestimonials} highlight />
              </div>
              <h2 className="display mt-10 text-2xl text-forest">Recent enquiries</h2>
              <div className="mt-4 overflow-x-auto border border-gold/20 bg-ivory">
                <table className="w-full min-w-[640px] text-sm">
                  <thead>
                    <tr className="border-b border-gold/20 text-left text-xs uppercase tracking-wider text-ink/50">
                      <th className="p-3">Code</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">Event</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Guests</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recent.map((b) => (
                      <tr key={String(b.id)} className="border-b border-gold/10">
                        <td className="p-3 font-mono text-xs">{String(b.booking_code)}</td>
                        <td className="p-3">{String(b.customer_name)}</td>
                        <td className="p-3 capitalize">{String(b.event_type)}</td>
                        <td className="p-3">{String(b.event_date)}</td>
                        <td className="p-3">{String(b.guest_count)}</td>
                        <td className="p-3">
                          <span className="inline-block bg-leaf/15 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-leaf-deep">
                            {String(b.status)}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {recent.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-6 text-center text-ink/45">
                          No enquiries yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "bookings" && <AdminBookings authedFetch={authedFetch} />}
          {tab === "images" && <AdminUpload authedFetch={authedFetch} />}
          {tab !== "overview" && tab !== "bookings" && tab !== "images" && (
            <AdminEntity entity={tab} authedFetch={authedFetch} />
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, highlight }: { label: string; value?: number; highlight?: boolean }) {
  return (
    <div className={cn("border p-5", highlight ? "border-gold/60 bg-beige" : "border-gold/20 bg-ivory")}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">{label}</p>
      <p className="display mt-2 text-4xl text-forest">{value ?? "—"}</p>
    </div>
  );
}
