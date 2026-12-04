"use client";
import { useState } from "react";
import { Maximize2, Video, VideoOff } from "lucide-react";
import { GlassBadge } from "@/components/glass/badges";
import { GlassModal } from "@/components/glass/modal";
import { cn } from "@/lib/cn";
export default function CameraPreview({ title, sub, online, recording, onRecord, onOpen }: { title: string; sub: string; online: boolean; recording: boolean; onRecord: () => void; onOpen: string }) {
  const [fs, setFs] = useState(false);
  const body = (
    <div className={cn("relative overflow-hidden rounded-2xl border border-white/10", online ? "road-anim bg-gradient-to-b from-[#0d1526] via-[#101b33] to-[#070A12]" : "bg-white/[0.02]")}>
      <div className="flex h-40 flex-col items-center justify-center gap-1 sm:h-44">
        <span className="text-4xl">{online ? "🏍" : "📷"}</span>
        <span className="text-xs font-black tracking-widest">{online ? "DEMO FOOTAGE" : "OFFLINE (DEMO)"}</span>
        <span className="text-[11px] text-[#9CA8BA]">{online ? "Animated placeholder — not a real camera feed" : "Simulated disconnect"}</span>
      </div>
      <div className="absolute left-2 top-2 flex gap-1.5">
        {recording && online && <GlassBadge tone="bad">● REC</GlassBadge>}
        <GlassBadge tone={online ? "ok" : "bad"}>{online ? "1080p" : "OFFLINE"}</GlassBadge>
      </div>
      <div className="absolute bottom-2 left-2 text-[10px] text-white/70">{sub}</div>
    </div>
  );
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <div className="text-sm font-bold">{title}</div>
        <div className="flex gap-1.5">
          <button aria-label="Toggle recording" onClick={onRecord} className="btn-ghost rounded-lg p-1.5">{recording ? <Video size={15} className="text-[#FF5F72]" /> : <VideoOff size={15} />}</button>
          <button aria-label="Fullscreen preview" onClick={() => setFs(true)} className="btn-ghost rounded-lg p-1.5"><Maximize2 size={15} /></button>
          <a href={onOpen} className="btn-ghost rounded-lg px-2 py-1.5 text-[11px] font-bold">Open</a>
        </div>
      </div>
      {body}
      <GlassModal open={fs} onClose={() => setFs(false)} title={title + " — fullscreen (demo)"} wide>
        <div className="scale-105">{body}</div>
        <p className="mt-3 text-xs text-[#9CA8BA]">Demonstration placeholder. No real camera connected.</p>
      </GlassModal>
    </div>
  );
}
