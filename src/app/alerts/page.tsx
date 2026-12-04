"use client";
import { useMemo, useState } from "react";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassBadge } from "@/components/glass/badges";
import { useDemo } from "@/lib/store";
import { toast } from "sonner";
export default function AlertsPage() { return <Guard><A /></Guard>; }
function A() {
  const s = useDemo();
  const [q, setQ] = useState("");
  const [sev, setSev] = useState("all");
  const [cat, setCat] = useState("all");
  const list = useMemo(() => s.alerts.filter((a) => (sev === "all" || a.severity === sev) && (cat === "all" || a.category === cat) && (a.title + a.detail).toLowerCase().includes(q.toLowerCase())), [s.alerts, q, sev, cat]);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div><h1 className="text-2xl font-black">Alert Center</h1><p className="text-xs text-[#9CA8BA]">{s.alerts.filter((a) => !a.read).length} unread • demo notifications only.</p></div>
        <button className="btn-ghost rounded-xl px-3 py-2 text-xs" onClick={() => { s.markAllAlerts(); toast.success("All marked read"); }}>Mark all read</button>
      </div>
      <GlassCard>
        <div className="mb-3 flex flex-wrap gap-2">
          <input aria-label="Search alerts" className="glass-input max-w-xs text-xs" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
          <select aria-label="Severity" className="glass-input w-auto text-xs" value={sev} onChange={(e) => setSev(e.target.value)}><option value="all">All severity</option><option value="info">Informational</option><option value="warning">Warning</option><option value="critical">Critical</option></select>
          <select aria-label="Category" className="glass-input w-auto text-xs" value={cat} onChange={(e) => setCat(e.target.value)}><option value="all">All categories</option><option value="security">Security</option><option value="geofence">Geofence</option><option value="crash">Crash</option><option value="camera">Camera</option><option value="battery">Battery</option><option value="ignition">Ignition</option></select>
          <button className="btn-ghost rounded-xl px-3 py-2 text-xs" onClick={() => { if (Notification && Notification.permission === "default") Notification.requestPermission(); toast.info("Browser permission requested (demo)"); }}>Enable browser alerts</button>
        </div>
        <div className="space-y-2">
          {list.map((a) => (
            <div key={a.id} className={`rounded-xl border p-3 text-xs ${a.read ? "border-white/5 bg-white/[0.02]" : "border-[#75E6FF]/25 bg-[#75E6FF]/[0.05]"}`}>
              <div className="flex flex-wrap items-center gap-2"><GlassBadge tone={a.severity === "critical" ? "bad" : a.severity === "warning" ? "warn" : "info"}>{a.severity}</GlassBadge><GlassBadge>{a.category}</GlassBadge>{a.demo && <GlassBadge tone="warn">DEMO</GlassBadge>}<span className="ml-auto text-[#9CA8BA]">{new Date(a.at).toLocaleString()}</span></div>
              <div className="mt-1 font-bold">{a.title}</div><div className="text-[#9CA8BA]">{a.detail}</div>
              <div className="mt-2 flex gap-2">{!a.read && <button className="btn-ghost rounded-lg px-2 py-1" onClick={() => s.markAlert(a.id)}>Mark read</button>}<button className="rounded-lg bg-[#FF5F72]/15 px-2 py-1 text-[#FF5F72]" onClick={() => s.deleteAlert(a.id)}>Delete</button></div>
            </div>
          ))}
          {list.length === 0 && <p className="text-xs text-[#9CA8BA]">No alerts match. All clear.</p>}
        </div>
      </GlassCard>
    </div>
  );
}
