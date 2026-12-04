"use client";
import { useMemo, useState } from "react";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassBadge } from "@/components/glass/badges";
import { GlassModal, Confirm } from "@/components/glass/modal";
import { GlassSwitch } from "@/components/glass/switch";
import CameraPreview from "@/components/CameraPreview";
import { useDemo } from "@/lib/store";
import { toast } from "sonner";

function D() {
  const s = useDemo();
  const [tab, setTab] = useState("live");
  const [q, setQ] = useState("");
  const [camF, setCamF] = useState("all");
  const [play, setPlay] = useState<string | null>(null);
  const [del, setDel] = useState<string | null>(null);
  const clip = s.clips.find((c) => c.id === play);
  const filtered = useMemo(() => s.clips.filter((c) => (camF === "all" || c.camera === camF) && (c.filename.toLowerCase().includes(q.toLowerCase()) || c.event.toLowerCase().includes(q.toLowerCase()))), [s.clips, q, camF]);
  const pct = Math.round((s.storageUsedGb / s.storageCapGb) * 100);
  const tabs: [string, string][] = [["live", "Live Preview"], ["clips", "Recordings"], ["storage", "Storage"], ["settings", "Settings"]];
  return (
    <div className="space-y-4">
      <div><h1 className="text-2xl font-black">Dual Dashcam</h1><p className="text-xs text-[#9CA8BA]">Demo placeholders — no real camera connected.</p></div>
      <div className="glass flex gap-1 p-1">
        {tabs.map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={`flex-1 rounded-xl px-3 py-2 text-xs font-bold ${tab === k ? "bg-[#75E6FF]/20 text-white" : "text-[#9CA8BA]"}`}>{l}</button>)}
      </div>
      {tab === "live" && (
        <div className="grid gap-4 md:grid-cols-2">
          <GlassCard><CameraPreview title="Front — Road View" sub="1080p demo" online={s.frontCam} recording={s.recording.front} onRecord={() => s.setRecording("front", !s.recording.front)} onOpen="/dashcam" /></GlassCard>
          <GlassCard><CameraPreview title="Rear — Rear View" sub="1080p demo" online={s.rearCam} recording={s.recording.rear} onRecord={() => s.setRecording("rear", !s.recording.rear)} onOpen="/dashcam" /></GlassCard>
        </div>
      )}
      {tab === "clips" && (
        <GlassCard>
          <div className="mb-3 flex flex-wrap gap-2">
            <input aria-label="Search clips" className="glass-input max-w-xs text-xs" placeholder="Search clips…" value={q} onChange={(e) => setQ(e.target.value)} />
            <select aria-label="Camera filter" className="glass-input w-auto text-xs" value={camF} onChange={(e) => setCamF(e.target.value)}><option value="all">Both</option><option value="front">Front</option><option value="rear">Rear</option></select>
          </div>
          <div className="space-y-2">
            {filtered.map((c) => (
              <div key={c.id} className="flex flex-wrap items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs">
                <div className="min-w-0 flex-1"><div className="truncate font-bold">{c.filename}</div><div className="text-[#9CA8BA]">{c.camera} • {new Date(c.at).toLocaleString()} • {c.event}</div></div>
                <button className="btn-ghost rounded-lg px-2.5 py-1.5" onClick={() => setPlay(c.id)}>Play</button>
                <button className="rounded-lg bg-[#FF5F72]/15 px-2.5 py-1.5 text-[#FF5F72]" onClick={() => setDel(c.id)}>Delete</button>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
      {tab === "storage" && (
        <GlassCard>
          <h2 className="font-black">Storage (simulated)</h2>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#75E6FF] to-[#A78BFA]" style={{ width: Math.min(100, pct) + "%" }} /></div>
          <p className="mt-2 text-xs">{s.storageUsedGb.toFixed(1)} / {s.storageCapGb} GB ({pct}%)</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <select aria-label="Capacity" className="glass-input w-auto text-xs" value={s.storageCapGb} onChange={(e) => s.setStorage(s.storageUsedGb, Number(e.target.value))}><option value={64}>64 GB</option><option value={128}>128 GB</option><option value={256}>256 GB</option></select>
            <button className="btn-ghost rounded-xl px-3 py-2 text-xs" onClick={() => { s.setStorage(s.storageCapGb * 0.97, s.storageCapGb); toast.warning("Storage-full (demo)"); }}>Simulate full</button>
            <button className="btn-ghost rounded-xl px-3 py-2 text-xs" onClick={() => { s.setStorage(10, s.storageCapGb); toast.success("Cleanup simulated"); }}>Cleanup</button>
          </div>
        </GlassCard>
      )}
      {tab === "settings" && (
        <GlassCard>
          <h2 className="mb-3 font-black">Camera Settings (demo)</h2>
          <div className="grid gap-3 text-xs sm:grid-cols-2">
            <label className="font-bold">Resolution<select className="glass-input mt-1" value={s.camSettings.resolution} onChange={(e) => s.setCamSettings({ resolution: e.target.value })}><option>720p</option><option>1080p</option><option>2K</option></select></label>
            <label className="font-bold">Loop<select className="glass-input mt-1" value={s.camSettings.loop} onChange={(e) => s.setCamSettings({ loop: e.target.value })}><option>1 min</option><option>3 min</option><option>5 min</option></select></label>
            <div className="flex items-center justify-between rounded-xl border border-white/10 p-3"><span className="font-bold">Parking</span><GlassSwitch checked={s.camSettings.parking} onChange={(v) => s.setCamSettings({ parking: v })} label="Parking" /></div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 p-3"><span className="font-bold">Audio</span><GlassSwitch checked={s.camSettings.audio} onChange={(v) => s.setCamSettings({ audio: v })} label="Audio" /></div>
          </div>
        </GlassCard>
      )}
      <GlassModal open={!!play} onClose={() => setPlay(null)} title="Clip preview — demo metadata" wide>
        {clip && <div><p className="font-bold">{clip.filename}</p><pre className="mt-3 overflow-x-auto rounded-xl bg-black/40 p-3 text-[11px]">{JSON.stringify(clip, null, 2)}</pre><div className="mt-2"><GlassBadge>DEMO FOOTAGE</GlassBadge></div></div>}
      </GlassModal>
      <Confirm open={!!del} onClose={() => setDel(null)} onYes={() => { s.setClips(s.clips.filter((c) => c.id !== del)); toast.success("Deleted (demo)"); }} title="Delete clip?" body="Removes this demo clip locally." />
    </div>
  );
}
export default function DashcamPage() { return <Guard><D /></Guard>; }