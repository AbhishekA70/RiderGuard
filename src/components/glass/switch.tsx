"use client";
import { cn } from "@/lib/cn";
export function GlassSwitch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button role="switch" aria-checked={checked} aria-label={label ?? "toggle"} onClick={() => onChange(!checked)}
      className={cn("relative h-7 w-12 shrink-0 rounded-full border transition", checked ? "bg-[#75E6FF]/25 border-[#75E6FF]/50" : "bg-white/5 border-white/15")}>
      <span className={cn("absolute top-0.5 h-5 w-5 rounded-full transition-all", checked ? "left-[26px] bg-[#75E6FF]" : "left-0.5 bg-white/50")} />
    </button>
  );
}
