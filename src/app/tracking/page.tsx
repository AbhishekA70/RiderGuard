"use client";
import { useEffect } from "react";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassBadge } from "@/components/glass/badges";
import DemoMap from "@/components/DemoMap";
import { useDemo } from "@/lib/store";

export default function TrackingPage() { return <Guard><T /></Guard>; }
function T() {
  const tick = useDemo((s) => s.tickSimulation);
  const s = useDemo();
  useEffect(() => { const i = setInterval(tick, 2500); return () => clearInterval(i); }, [tick]);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div><h1 className="text-2xl font-black">Live Tracking</h1><p className="text-xs text-[#9CA8BA]">Predefined Ranchi demo route — not real GPS.</p></div>
        <GlassBadge tone={s.tracking ? "ok" : "info"}>{s.tracking ? "SIMULATION ACTIVE" : "SIMULATION IDLE"}</GlassBadge>
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <DemoMap center={[s.position.lat, s.position.lng]} marker={[s.position.lat, s.position.lng]} trail={s.trail} height={380}
            fences={s.geofences.filter((g) => g.enabled).map((g) => ({ lat: g.lat, lng: g.lng, radiusM: g.radiusM, name: g.name }))} />
          <div className="mt-3 flex flex-wrap gap-2">
            {!s.tracking ? <button className="btn-accent rounded-xl px-4 py-2 text-xs" onClick={() => s.setTracking(true)}>Start tracking</button>
              : <button className="btn-ghost rounded-xl px-4 py-2 text-xs" onClick={() => s.setTracking(false)}>Stop tracking</button>}
            <button className="btn-ghost rounded-xl px-4 py-2 text-xs" onClick={() => s.pushEvent("gps", "GPS synchronized", "Simulated fix", "info")}>Sync now</button>
          </div>
        </GlassCard>
        <div className="space-y-4">
          <GlassCard>
            <div className="text-center"><div className="text-5xl font-black text-[#75E6FF]">{s.position.speedKmh}</div><div className="text-xs text-[#9CA8BA]">km/h (simulated)</div></div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              {[["Heading", s.position.heading + "°"], ["Accuracy", "±" + s.position.accuracyM + " m"], ["Distance", s.tripDistKm.toFixed(2) + " km"], ["Signal", s.cellOk ? "4G good" : "No link"], ["Updated", new Date(s.position.updatedAt).toLocaleTimeString()], ["Session", s.tripStartAt ? new Date(s.tripStartAt).toLocaleTimeString() : "—"]].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5"><div className="text-[#9CA8BA]">{k}</div><div className="font-bold">{v}</div></div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <h2 className="mb-2 font-black">Location details</h2>
            <p className="font-mono text-xs">{s.position.lat.toFixed(5)}, {s.position.lng.toFixed(5)}</p>
            <p className="mt-1 text-xs text-[#9CA8BA]">Demo position near Lalpur, Ranchi. Never your real location.</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
