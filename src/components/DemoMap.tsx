"use client";
import dynamic from "next/dynamic";
const RLMap = dynamic(() => import("./inner"), { ssr: false, loading: () => <div className="glass flex h-full min-h-[280px] items-center justify-center text-sm text-[#9CA8BA]">Loading map…</div> });
export default function DemoMap(props: { center: [number, number]; marker: [number, number]; trail?: [number, number][]; fences?: { lat: number; lng: number; radiusM: number; name: string }[]; height?: number }) {
  return <RLMap {...props} />;
}
