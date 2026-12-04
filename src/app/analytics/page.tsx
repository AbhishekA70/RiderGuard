"use client";
import Guard from "@/components/Guard";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassBadge } from "@/components/glass/badges";
import { useDemo } from "@/lib/store";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
export default function AnalyticsPage() { return <Guard><An /></Guard>; }
function An() {
  const s = useDemo();
  const dist = s.rides.slice(0, 8).reverse().map((r) => ({ d: new Date(r.startTime).toLocaleDateString(undefined, { day: "numeric", month: "short" }), km: r.distanceKm, min: r.durationMin, avg: r.avgSpeed }));
  const sev = [{ k: "Security", v: s.events.filter((e) => e.type === "security").length }, { k: "GPS", v: s.events.filter((e) => e.type === "gps").length }, { k: "Camera", v: s.events.filter((e) => e.type === "camera").length }, { k: "Geofence", v: s.events.filter((e) => e.type === "geofence").length }, { k: "Crash", v: s.events.filter((e) => e.type === "crash").length }];
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2"><h1 className="text-2xl font-black">Analytics</h1><GlassBadge tone="warn">ILLUSTRATIVE DEMO DATA</GlassBadge></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <GlassCard><h2 className="mb-2 text-sm font-black">Distance over time (km)</h2><div className="h-56"><ResponsiveContainer><LineChart data={dist}><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="d" tick={{ fill: "#9CA8BA", fontSize: 10 }} /><YAxis tick={{ fill: "#9CA8BA", fontSize: 10 }} /><Tooltip contentStyle={{ background: "#0B1020", border: "1px solid rgba(255,255,255,.15)" }} /><Line type="monotone" dataKey="km" stroke="#75E6FF" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer></div></GlassCard>
        <GlassCard><h2 className="mb-2 text-sm font-black">Ride duration (min)</h2><div className="h-56"><ResponsiveContainer><BarChart data={dist}><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="d" tick={{ fill: "#9CA8BA", fontSize: 10 }} /><YAxis tick={{ fill: "#9CA8BA", fontSize: 10 }} /><Tooltip contentStyle={{ background: "#0B1020", border: "1px solid rgba(255,255,255,.15)" }} /><Bar dataKey="min" fill="#A78BFA" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div></GlassCard>
        <GlassCard><h2 className="mb-2 text-sm font-black">Average speed (km/h)</h2><div className="h-56"><ResponsiveContainer><BarChart data={dist}><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="d" tick={{ fill: "#9CA8BA", fontSize: 10 }} /><YAxis tick={{ fill: "#9CA8BA", fontSize: 10 }} /><Tooltip contentStyle={{ background: "#0B1020", border: "1px solid rgba(255,255,255,.15)" }} /><Bar dataKey="avg" fill="#42D392" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div></GlassCard>
        <GlassCard><h2 className="mb-2 text-sm font-black">Events by category</h2><div className="h-56"><ResponsiveContainer><BarChart data={sev} layout="vertical"><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis type="number" tick={{ fill: "#9CA8BA", fontSize: 10 }} /><YAxis dataKey="k" type="category" tick={{ fill: "#9CA8BA", fontSize: 10 }} width={70} /><Tooltip contentStyle={{ background: "#0B1020", border: "1px solid rgba(255,255,255,.15)" }} /><Bar dataKey="v" fill="#FFC66D" radius={[0, 6, 6, 0]} /></BarChart></ResponsiveContainer></div></GlassCard>
      </div>
    </div>
  );
}
