"use client";
import { useState } from "react";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassBadge } from "@/components/glass/badges";
import CrashModal from "@/components/CrashModal";
import { useDemo } from "@/lib/store";
import { useCrash } from "@/lib/crash";
import { indianPhone } from "@/lib/auth";
export default function SafetyPage() { return <Guard><S /></Guard>; }
function S() {
  const s = useDemo();
  const { countdown, startCrash } = useCrash();
  const [name, setName] = useState("");
  const [rel, setRel] = useState("");
  const [phone, setPhone] = useState("");
  const add = () => {
    if (name.trim().length < 2) return toast.error("Enter a name");
    if (!indianPhone(phone)) return toast.error("Enter a valid Indian mobile number");
    s.setContactList([...s.contacts, { id: uid("ec"), name: name.trim(), relation: rel.trim() || "—", phone: phone.trim(), priority: s.contacts.length + 1 }]);
    setName(""); setRel(""); setPhone(""); toast.success("Emergency contact saved (demo)");
  };
  return (
    <div className="space-y-4">
      <div><h1 className="text-2xl font-black">Crash & Safety</h1><p className="text-xs text-[#9CA8BA]">Software demonstration — not a validated crash-detection system. No SMS/calls are ever sent.</p></div>
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard>
          <h2 className="font-black">Crash detection (simulated)</h2>
          <div className="mt-2 flex items-center gap-2"><GlassBadge tone="ok">● SENSOR ONLINE (DEMO)</GlassBadge></div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-white/[0.03] p-3"><div className="text-[#9CA8BA]">Accel X/Y/Z</div><div className="font-mono font-bold">0.12 / -0.04 / 1.01 g</div></div>
            <div className="rounded-xl bg-white/[0.03] p-3"><div className="text-[#9CA8BA]">Gyro</div><div className="font-mono font-bold">2.1 / 0.8 / -1.2 °/s</div></div>
            <div className="rounded-xl bg-white/[0.03] p-3"><div className="text-[#9CA8BA]">Impact meter</div><div className="font-bold text-[#42D392]">LOW (demo)</div></div>
            <div className="rounded-xl bg-white/[0.03] p-3"><div className="text-[#9CA8BA]">Countdown</div><div className="font-bold">{countdown ?? "idle"}</div></div>
          </div>
          <button className="mt-4 w-full rounded-xl bg-[#FF5F72] py-3 text-sm font-black text-white" onClick={() => { startCrash(); toast.error("Crash simulation started (demo)"); }}>SIMULATE CRASH EVENT</button>
        </GlassCard>
        <GlassCard>
          <h2 className="font-black">Emergency contacts</h2>
          <div className="mt-2 space-y-2">
            {s.contacts.map((c) => (
              <div key={c.id} className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 text-xs">
                <div className="flex-1"><div className="font-bold">{c.name} <span className="text-[#9CA8BA]">• {c.relation} • P{c.priority}</span></div><div className="font-mono">{c.phone}</div></div>
                <button className="text-[#FF5F72]" aria-label={"Delete " + c.name} onClick={() => { s.setContactList(s.contacts.filter((x) => x.id !== c.id)); toast.info("Contact removed (demo)"); }}>✕</button>
              </div>
            ))}
          </div>
          <div className="mt-3 grid gap-2 text-xs">
            <input aria-label="Contact name" className="glass-input" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input aria-label="Relationship" className="glass-input" placeholder="Relationship" value={rel} onChange={(e) => setRel(e.target.value)} />
            <input aria-label="Phone" className="glass-input" placeholder="+91…" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <button className="btn-accent rounded-xl py-2" onClick={add}>Add contact</button>
            <button className="btn-ghost rounded-xl py-2" onClick={() => toast.info("Emergency test simulated — nobody contacted (demo)")}>Test emergency workflow (demo)</button>
          </div>
        </GlassCard>
        <GlassCard>
          <h2 className="font-black">Recent safety events</h2>
          <div className="mt-2 space-y-2 text-xs">
            {s.crashes.length === 0 && <p className="text-[#9CA8BA]">No crash tests yet. Use the simulate button.</p>}
            {s.crashes.map((c) => <div key={c.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5"><div className="font-bold">{c.intensityG}g • {c.status}</div><div className="text-[#9CA8BA]">{new Date(c.at).toLocaleString()} • {c.lat.toFixed(3)}, {c.lng.toFixed(3)} (sim)</div></div>)}
          </div>
        </GlassCard>
      </div>
      <CrashModal />
    </div>
  );
}
import { uid } from "@/lib/seed";
import { toast } from "sonner";
