"use client";
import { useState } from "react";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassSwitch } from "@/components/glass/switch";
import { Confirm } from "@/components/glass/modal";
import DemoMap from "@/components/DemoMap";
import { useDemo } from "@/lib/store";
import { uid } from "@/lib/seed";
import { toast } from "sonner";
export default function GeoPage() { return <Guard><G /></Guard>; }
function G() {
  const s = useDemo();
  const [name, setName] = useState("");
  const [radius, setRadius] = useState(300);
  const [del, setDel] = useState<string | null>(null);
  const create = () => {
    if (name.trim().length < 2) return toast.error("Enter a geofence name");
    s.setGeofences([...s.geofences, { id: uid("gf"), name: name.trim(), lat: s.position.lat, lng: s.position.lng, radiusM: radius, enabled: true, entryAlert: true, exitAlert: true }]);
    setName(""); toast.success("Geofence created at bike position (demo)");
    s.pushEvent("geofence", "Geofence created", name.trim() + " (demo)", "info");
  };
  return (
    <div className="space-y-4">
      <div><h1 className="text-2xl font-black">Geofencing</h1><p className="text-xs text-[#9CA8BA]">Circular demo zones. Crossings are simulated from the demo position.</p></div>
      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <DemoMap center={[s.position.lat, s.position.lng]} marker={[s.position.lat, s.position.lng]} trail={s.trail} height={340}
            fences={s.geofences.map((g) => ({ lat: g.lat, lng: g.lng, radiusM: g.radiusM, name: g.name }))} />
        </GlassCard>
        <GlassCard>
          <h2 className="font-black">Create geofence</h2>
          <div className="mt-2 grid gap-2 text-xs">
            <input aria-label="Geofence name" className="glass-input" placeholder="e.g. Gym Zone" value={name} onChange={(e) => setName(e.target.value)} />
            <label className="font-bold">Radius: {radius} m<input aria-label="Radius" type="range" min={100} max={2000} step={50} value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-full" /></label>
            <p className="text-[#9CA8BA]">Center: bike demo position {s.position.lat.toFixed(4)}, {s.position.lng.toFixed(4)}</p>
            <button className="btn-accent rounded-xl py-2" onClick={create}>Create at bike location</button>
            <button className="btn-ghost rounded-xl py-2" onClick={() => { s.pushEvent("geofence", "Geofence entered", "Manual test (simulated)", "info"); toast.info("Entry simulated (demo)"); }}>Test entry alert</button>
          </div>
        </GlassCard>
      </div>
      <GlassCard>
        <h2 className="mb-2 font-black">Zones</h2>
        <div className="space-y-2">
          {s.geofences.map((g) => (
            <div key={g.id} className="flex flex-wrap items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs">
              <div className="min-w-0 flex-1"><div className="font-bold">{g.name}</div><div className="text-[#9CA8BA]">{g.lat.toFixed(4)}, {g.lng.toFixed(4)} • {g.radiusM} m</div></div>
              <label className="flex items-center gap-1.5">Enabled<GlassSwitch checked={g.enabled} onChange={(v) => s.setGeofences(s.geofences.map((x) => (x.id === g.id ? { ...x, enabled: v } : x)))} label={g.name} /></label>
              <button className="btn-ghost rounded-lg px-2 py-1" onClick={() => { const r = prompt("New radius (m)", String(g.radiusM)); if (r && Number(r) >= 50) { s.setGeofences(s.geofences.map((x) => (x.id === g.id ? { ...x, radiusM: Number(r) } : x))); toast.success("Radius updated (demo)"); } }}>Edit</button>
              <button className="rounded-lg bg-[#FF5F72]/15 px-2 py-1 text-[#FF5F72]" onClick={() => setDel(g.id)}>Delete</button>
            </div>
          ))}
        </div>
      </GlassCard>
      <Confirm open={!!del} onClose={() => setDel(null)} onYes={() => s.setGeofences(s.geofences.filter((g) => g.id !== del))} title="Delete geofence?" body="Removes this demo zone locally." />
    </div>
  );
}
