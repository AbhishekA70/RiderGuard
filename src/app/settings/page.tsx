"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassSwitch } from "@/components/glass/switch";
import { Confirm } from "@/components/glass/modal";
import { useDemo } from "@/lib/store";
import { toast } from "sonner";
export default function SettingsPage() { return <Guard><St /></Guard>; }
function St() {
  const s = useDemo();
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);
  const apply = (p: Partial<typeof s.prefs>) => {
    s.setPrefs(p);
    const n = { ...s.prefs, ...p };
    document.documentElement.style.setProperty("--accent", n.accent);
  };
  const notifRow = (k: string, label: string) => (
    <div className="flex items-center justify-between rounded-xl bg-white/[0.03] p-3 text-xs"><span className="font-bold">{label}</span><GlassSwitch checked={!!s.prefs.notif[k]} onChange={(v) => s.setPrefs({ notif: { ...s.prefs.notif, [k]: v } })} label={label} /></div>
  );
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">Settings</h1>
      <div className="grid gap-4 lg:grid-cols-2">
        <GlassCard>
          <h2 className="mb-2 font-black">Appearance</h2>
          <div className="grid gap-2 text-xs">
            <label className="font-bold">Theme<select aria-label="Theme" className="glass-input mt-1" value={s.prefs.theme} onChange={(e) => apply({ theme: e.target.value as "dark" | "light" })}><option value="dark">Dark</option><option value="light">Light</option></select></label>
            <label className="font-bold">Accent<input aria-label="Accent color" type="color" value={s.prefs.accent} onChange={(e) => apply({ accent: e.target.value })} className="mt-1 h-10 w-full cursor-pointer rounded-xl bg-transparent" /></label>
            <div className="flex items-center justify-between rounded-xl bg-white/[0.03] p-3"><span className="font-bold">Reduced motion</span><GlassSwitch checked={s.prefs.reducedMotion} onChange={(v) => apply({ reducedMotion: v })} label="Reduced motion" /></div>
          </div>
        </GlassCard>
        <GlassCard><h2 className="mb-2 font-black">Notifications (demo)</h2><div className="grid gap-2">{notifRow("security", "Security alerts")}{notifRow("crash", "Crash alerts")}{notifRow("geofence", "Geofence alerts")}{notifRow("camera", "Camera alerts")}{notifRow("battery", "Battery warnings")}</div></GlassCard>
        <GlassCard>
          <h2 className="mb-2 font-black">Privacy & data</h2>
          <p className="text-xs text-[#9CA8BA]">All demo data lives in your browser localStorage. Location is a fixed Ranchi simulation.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button className="btn-ghost rounded-xl px-3 py-2 text-xs" onClick={() => { const blob = new Blob([localStorage.getItem("riderguard-demo-v1") ?? "{}"], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "riderguard-demo.json"; a.click(); toast.success("Demo data exported"); }}>Export demo data</button>
            <button className="rounded-xl bg-[#FF5F72]/15 px-3 py-2 text-xs text-[#FF5F72]" onClick={() => setConfirm(true)}>Clear demo data</button>
          </div>
        </GlassCard>
        <GlassCard>
          <h2 className="mb-2 font-black">System</h2>
          <div className="space-y-2 text-xs">
            {[["Version", "1.0.0-demo"], ["Environment", "frontend demo"], ["Mock services", "active"], ["Persistence", "localStorage"]].map(([k, v]) => <div key={k} className="flex justify-between rounded-xl bg-white/[0.03] p-2.5"><span className="text-[#9CA8BA]">{k}</span><b>{v}</b></div>)}
            <button className="btn-ghost w-full rounded-xl py-2" onClick={() => { s.logout(); router.push("/login"); toast.info("Logged out (demo)"); }}>Logout</button>
          </div>
        </GlassCard>
      </div>
      <Confirm open={confirm} onClose={() => setConfirm(false)} onYes={() => { s.resetAll(); toast.success("Demo data reset"); }} title="Clear demo data?" body="Restores the initial simulated scenario." />
    </div>
  );
}
