"use client";
import { useState } from "react";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassBadge } from "@/components/glass/badges";
import { GlassModal } from "@/components/glass/modal";
import { deviceList, useDemo } from "@/lib/store";
import { toast } from "sonner";
export default function DevicesPage() { return <Guard><Dv /></Guard>; }
function Dv() {
  const s = useDemo();
  const [sel, setSel] = useState<string | null>(null);
  const devs = deviceList(s);
  const cur = devs.find((d) => d.id === sel);
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2"><h1 className="text-2xl font-black">Device Management</h1><GlassBadge tone="warn">DEMO HARDWARE — NOT CONNECTED</GlassBadge></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {devs.map((d) => (
          <GlassCard key={d.id}>
            <div className="flex items-center justify-between"><h2 className="text-sm font-black">{d.name}</h2><GlassBadge tone={d.status === "online" ? "ok" : "bad"}>{d.status}</GlassBadge></div>
            <p className="mt-1 font-mono text-[11px] text-[#9CA8BA]">{d.id} • {d.firmware}</p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-[#42D392]" style={{ width: d.health + "%" }} /></div>
            <p className="mt-1 text-[11px] text-[#9CA8BA]">Health {d.health}% • seen {new Date(d.lastSeen).toLocaleTimeString()}{d.battery !== undefined ? ` • batt ${d.battery}%` : ""}</p>
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold">
              <button className="btn-ghost rounded-lg px-2 py-1.5" onClick={() => setSel(d.id)}>Details</button>
              {d.status === "online"
                ? <button className="rounded-lg bg-[#FFC66D]/15 px-2 py-1.5 text-[#FFC66D]" onClick={() => { s.setDevice(d.id, "offline"); s.pushEvent("device", d.name + " disconnected", "Simulated", "warning"); toast.warning(d.name + " offline (demo)"); }}>Disconnect</button>
                : <button className="rounded-lg bg-[#42D392]/15 px-2 py-1.5 text-[#42D392]" onClick={() => { s.setDevice(d.id, "online"); toast.success(d.name + " reconnected (demo)"); }}>Reconnect</button>}
            </div>
          </GlassCard>
        ))}
      </div>
      <GlassModal open={!!cur} onClose={() => setSel(null)} title={cur?.name + " (demo)"}>
        {cur && <pre className="overflow-x-auto rounded-xl bg-black/40 p-3 text-[11px]">{JSON.stringify(cur, null, 2)}</pre>}
      </GlassModal>
    </div>
  );
}
