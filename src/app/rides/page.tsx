"use client";
import { useMemo, useState } from "react";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassModal } from "@/components/glass/modal";
import DemoMap from "@/components/DemoMap";
import { useDemo } from "@/lib/store";
import type { Ride } from "@/types";
import { toast } from "sonner";
export default function RidesPage() { return <Guard><R /></Guard>; }
function R() {
  const s = useDemo();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<Ride | null>(null);
  const list = useMemo(() => [...s.rides].sort((a, b) => +new Date(b.startTime) - +new Date(a.startTime)).filter((r) => (r.startLoc + r.endLoc).toLowerCase().includes(q.toLowerCase())), [s.rides, q]);
  const csv = () => {
    const rows = [["id", "start", "end", "km", "min", "avg", "max"], ...list.map((r) => [r.id, r.startTime, r.endTime, r.distanceKm, r.durationMin, r.avgSpeed, r.maxSpeed])];
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "riderguard-trips-demo.csv"; a.click(); toast.success("Demo CSV exported");
  };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div><h1 className="text-2xl font-black">Ride History</h1><p className="text-xs text-[#9CA8BA]">Simulated trips — illustrative demo data.</p></div>
        <button className="btn-ghost rounded-xl px-3 py-2 text-xs" onClick={csv}>Export CSV (demo)</button>
      </div>
      <GlassCard>
        <input aria-label="Search trips" className="glass-input max-w-xs text-xs" placeholder="Search places…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="mt-3 space-y-2">
          {list.map((r) => (
            <button key={r.id} onClick={() => setSel(r)} className="grid w-full gap-1 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left text-xs sm:grid-cols-5">
              <span><b>{new Date(r.startTime).toLocaleDateString()}</b><br /><span className="text-[#9CA8BA]">{r.startLoc} → {r.endLoc}</span></span>
              <span>{r.distanceKm} km</span><span>{r.durationMin} min</span><span>{r.avgSpeed} avg / {r.maxSpeed} max</span><span className="text-[#75E6FF]">View route →</span>
            </button>
          ))}
        </div>
      </GlassCard>
      <GlassModal open={!!sel} onClose={() => setSel(null)} title={"Trip " + (sel?.id ?? "") + " (demo)"} wide>
        {sel && <div><DemoMap center={sel.route[0]} marker={sel.route[sel.route.length - 1]} trail={sel.route} height={260} /><p className="mt-2 text-xs text-[#9CA8BA]">{sel.startLoc} → {sel.endLoc} • {sel.distanceKm} km • {sel.durationMin} min</p></div>}
      </GlassModal>
    </div>
  );
}
