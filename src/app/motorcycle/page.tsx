"use client";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { useDemo } from "@/lib/store";
import { toast } from "sonner";
export default function MotoPage() { return <Guard><M /></Guard>; }
function M() {
  const s = useDemo();
  const m = s.motorcycle;
  const field = (k: keyof typeof m, label: string) => (
    <label className="block text-xs font-bold">{label}<input className="glass-input mt-1" value={m[k]} onChange={(e) => { s.setMotorcycle({ [k]: e.target.value }); }} /></label>
  );
  return (
    <div className="space-y-4">
      <div><h1 className="text-2xl font-black">My Motorcycle</h1><p className="text-xs text-[#9CA8BA]">Fictional demo profile — not connected to a real vehicle.</p></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <GlassCard>
          <h2 className="mb-3 font-black">TVS Apache RTR 310</h2>
          <div className="grid gap-3">{field("displayName", "Display name")}{field("nickname", "Nickname")}{field("regNo", "Registration")}{field("deviceId", "Device ID")}{field("purchaseDate", "Purchase date")}</div>
          <button className="btn-accent mt-4 rounded-xl px-4 py-2 text-xs" onClick={() => toast.success("Profile saved locally (demo)")}>Save profile</button>
        </GlassCard>
        <GlassCard>
          <h2 className="mb-3 font-black">Pairing & health (demo)</h2>
          <div className="space-y-2 text-xs">
            {[["Pairing", "Paired (simulated)"], ["Firmware", "v2.4.1-demo"], ["Front camera", s.frontCam ? "Online" : "Offline"], ["Rear camera", s.rearCam ? "Online" : "Offline"], ["Last sync", new Date(s.lastSync).toLocaleString()], ["Emergency contact", s.contacts[0]?.name ?? "—"]].map(([k, v]) => (
              <div key={k} className="flex justify-between rounded-xl bg-white/[0.03] p-2.5"><span className="text-[#9CA8BA]">{k}</span><b>{v}</b></div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
