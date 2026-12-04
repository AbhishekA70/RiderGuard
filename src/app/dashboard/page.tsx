"use client";
import { useEffect } from "react";
import Link from "next/link";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassBadge, StatusDot } from "@/components/glass/badges";
import DemoMap from "@/components/DemoMap";
import { useDemo } from "@/lib/store";
import { useCrash } from "@/lib/crash";
import { toast } from "sonner";

export default function DashboardPage() { return <Guard><Dash /></Guard>; }

function Dash() {
  const tick = useDemo((s) => s.tickSimulation);
  useEffect(() => { const i = setInterval(tick, 2500); return () => clearInterval(i); }, [tick]);
  const s = useDemo();
  const { startCrash } = useCrash();
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const rows: [string, string, boolean][] = [
    ["Ignition", s.ignition ? "ON" : "OFF", true],
    ["Vehicle", s.moving ? "Moving" : "Parked", true],
    ["GPS", s.gpsOk ? "Connected" : "Offline", s.gpsOk],
    ["4G", s.cellOk ? "Connected" : "Offline", s.cellOk],
    ["Front cam", s.frontCam ? "Online" : "Offline", s.frontCam],
    ["Rear cam", s.rearCam ? "Online" : "Offline", s.rearCam],
    ["Tracker batt.", s.trackerBattery + "%", s.trackerBattery > 20],
    ["Main batt.", "Demo estimate", true],
  ];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-black sm:text-3xl">{greet}, {s.user?.name ?? "Rider"}</h1>
          <p className="text-sm text-[#9CA8BA]">Your ride. Your safety. Your control.</p>
          <p className="mt-1 text-xs text-[#9CA8BA]">TVS Apache RTR 310 • {s.motorcycle.deviceId} • {s.motorcycle.regNo} • <span className="text-[#FFC66D]">Demo vehicle</span></p>
        </div>
        <GlassBadge tone={s.tracking ? "ok" : "info"}>{s.tracking ? "SIMULATION ACTIVE" : "SIMULATED GPS DATA"}</GlassBadge>
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-black">Live Location</h2>
            {!s.tracking
              ? <button className="btn-accent rounded-xl px-3 py-1.5 text-xs" onClick={() => s.setTracking(true)}>Start tracking</button>
              : <button className="btn-ghost rounded-xl px-3 py-1.5 text-xs" onClick={() => s.setTracking(false)}>Stop tracking</button>}
          </div>
          <DemoMap center={[s.position.lat, s.position.lng]} marker={[s.position.lat, s.position.lng]} trail={s.trail} height={300}
            fences={s.geofences.filter((g) => g.enabled).map((g) => ({ lat: g.lat, lng: g.lng, radiusM: g.radiusM, name: g.name }))} />
          <p className="mt-2 text-[11px] text-[#9CA8BA]">SIMULATED GPS DATA • Ranchi demo • {s.position.lat.toFixed(4)}, {s.position.lng.toFixed(4)} • {s.position.speedKmh} km/h</p>
        </GlassCard>
        <div className="space-y-4">
          <GlassCard>
            <h2 className="mb-3 font-black">Motorcycle Status</h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {rows.map(([k, v, ok]) => (
                <div key={k} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5"><div className="flex items-center gap-1.5 text-[#9CA8BA]"><StatusDot on={ok} />{k}</div><div className="mt-0.5 font-bold text-white">{v}</div></div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <h2 className="mb-2 font-black">Security</h2>
            <div className="flex items-center justify-between text-sm"><span>Mode: <b>{s.armed ? "ARMED" : "DISARMED"}</b></span><GlassBadge tone={s.armed ? "ok" : "warn"}>{s.armed ? "ARMED" : "DISARMED"}</GlassBadge></div>
            <button className="btn-accent mt-3 w-full rounded-xl py-2 text-xs" onClick={() => { s.toggleArm(); toast.success("Security toggled (demo)"); }}>{s.armed ? "Disarm" : "Arm"}</button>
          </GlassCard>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <GlassCard>
          <h2 className="mb-3 font-black">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <button className="btn-ghost rounded-xl p-3" onClick={() => toast.info("Bike located on demo map")}>Find my bike</button>
            <Link href="/dashcam" className="btn-ghost rounded-xl p-3 text-center">Front camera</Link>
            <Link href="/dashcam" className="btn-ghost rounded-xl p-3 text-center">Rear camera</Link>
            <button className="btn-ghost rounded-xl p-3" onClick={() => startCrash()}>Test crash alert</button>
            <Link href="/geofencing" className="btn-ghost rounded-xl p-3 text-center">Create geofence</Link>
            <Link href="/safety" className="btn-ghost rounded-xl p-3 text-center">Emergency contact</Link>
          </div>
        </GlassCard>
        <GlassCard>
          <h2 className="mb-3 font-black">Recent Events</h2>
          <div className="space-y-2">
            {s.events.slice(0, 6).map((e) => (
              <div key={e.id} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 text-xs">
                <span className={`h-2 w-2 shrink-0 rounded-full ${e.severity === "critical" ? "bg-[#FF5F72]" : e.severity === "warning" ? "bg-[#FFC66D]" : "bg-[#75E6FF]"}`} />
                <div className="min-w-0"><div className="font-bold">{e.label}</div><div className="truncate text-[#9CA8BA]">{e.detail}</div></div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}