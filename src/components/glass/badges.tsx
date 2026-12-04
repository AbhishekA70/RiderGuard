"use client";
import { cn } from "@/lib/cn";
export function GlassBadge({ tone = "info", children }: { tone?: "info" | "ok" | "warn" | "bad"; children: React.ReactNode }) {
  const c = tone === "ok" ? "text-[#42D392] border-[#42D392]/30 bg-[#42D392]/10" : tone === "warn" ? "text-[#FFC66D] border-[#FFC66D]/30 bg-[#FFC66D]/10" : tone === "bad" ? "text-[#FF5F72] border-[#FF5F72]/30 bg-[#FF5F72]/10" : "text-[#75E6FF] border-[#75E6FF]/30 bg-[#75E6FF]/10";
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide", c)}>{children}</span>;
}
export function StatusDot({ on, color = "#42D392" }: { on: boolean; color?: string }) {
  return <span className={on ? "pulse-dot inline-block h-2.5 w-2.5 rounded-full" : "inline-block h-2.5 w-2.5 rounded-full bg-white/20"} style={on ? { background: color, color } : undefined} />;
}
