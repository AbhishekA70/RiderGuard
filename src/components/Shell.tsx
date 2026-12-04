"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Bell, Bike, LayoutDashboard, Satellite, Video, ShieldAlert, History, Hexagon, Siren, BarChart3, Wrench, Settings, LogOut, Menu, FlaskConical, User } from "lucide-react";
import { useDemo } from "@/lib/store";
import { cn } from "@/lib/cn";
import { GlassBadge } from "@/components/glass/badges";
import DemoPanel from "@/components/DemoPanel";
import CrashModal from "@/components/CrashModal";
import { toast } from "sonner";

export const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/tracking", label: "Live Tracking", icon: Satellite },
  { href: "/dashcam", label: "Dashcam", icon: Video },
  { href: "/safety", label: "Crash & Safety", icon: ShieldAlert },
  { href: "/rides", label: "Ride History", icon: History },
  { href: "/geofencing", label: "Geofencing", icon: Hexagon },
  { href: "/alerts", label: "Alerts", icon: Siren },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/motorcycle", label: "My Motorcycle", icon: Bike },
  { href: "/devices", label: "Device Management", icon: Wrench },
  { href: "/settings", label: "Settings", icon: Settings },
];
export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const user = useDemo((s) => s.user);
  const logout = useDemo((s) => s.logout);
  const alerts = useDemo((s) => s.alerts);
  const unread = alerts.filter((a) => !a.read).length;
  const gpsOk = useDemo((s) => s.gpsOk);
  const cellOk = useDemo((s) => s.cellOk);
  const [mobile, setMobile] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const side = (
    <div className="flex h-full flex-col gap-1 p-4">
      <Link href="/dashboard" className="mb-3 flex items-center gap-3 px-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#75E6FF] to-[#A78BFA] text-xl font-black text-[#06121a]">R</span>
        <span><span className="block text-sm font-black tracking-widest">RIDERGUARD</span><span className="block text-[11px] text-[#9CA8BA]">Smart Ride Protection</span></span>
      </Link>
      {NAV.map((n) => {
        const active = path === n.href;
        const Icon = n.icon;
        return (
          <Link key={n.href} href={n.href} onClick={() => setMobile(false)}
            className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition", active ? "border border-[#75E6FF]/30 bg-[#75E6FF]/15 text-white" : "border border-transparent text-[#9CA8BA] hover:bg-white/5 hover:text-white")}>
            <Icon size={17} />{n.label}
            {n.href === "/alerts" && unread > 0 && <span className="ml-auto rounded-full bg-[#FF5F72] px-2 py-0.5 text-[10px] font-bold text-white">{unread}</span>}
          </Link>
        );
      })}
      <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-[11px] text-[#9CA8BA]">
        <div className="mb-1 flex items-center gap-1.5 font-bold text-white"><FlaskConical size={13} className="text-[#FFC66D]" /> DEMO MODE</div>
        Simulated data only. No hardware connected.
      </div>
    </div>
  );
  return (
    <div className="mx-auto flex min-h-screen max-w-[1400px]">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 lg:block"><div className="glass m-3 h-[calc(100vh-24px)] overflow-y-auto scroll-thin">{side}</div></aside>
      {mobile && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobile(false)} />
          <div className="glass absolute left-0 top-0 h-full w-72 overflow-y-auto">{side}</div>
        </div>
      )}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-[60] px-3 pt-3 lg:px-5">
          <div className="glass flex items-center gap-2 px-3 py-2.5">
            <button className="btn-ghost rounded-lg p-2 lg:hidden" aria-label="Open menu" onClick={() => setMobile(true)}><Menu size={18} /></button>
            <Link href="/dashboard" className="text-sm font-black tracking-widest lg:hidden">RIDERGUARD</Link>
            <div className="ml-auto flex items-center gap-2">
              <GlassBadge tone={gpsOk && cellOk ? "ok" : "bad"}>{gpsOk && cellOk ? "● CONNECTED (DEMO)" : "● LINK ISSUE (DEMO)"}</GlassBadge>
              <button className="btn-ghost hidden rounded-xl px-3 py-2 text-xs font-bold sm:block" onClick={() => setDemoOpen(true)}>DEMO CONTROL</button>
              <Link href="/alerts" aria-label="Notifications" className="btn-ghost relative rounded-xl p-2"><Bell size={17} />{unread > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-[#FF5F72] px-1.5 text-[10px] font-bold text-white">{unread}</span>}</Link>
              <span className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs sm:flex"><User size={14} />{user?.name ?? "Guest"}</span>
              <button aria-label="Logout" className="btn-ghost rounded-xl p-2" onClick={() => { logout(); toast.info("Logged out (demo)"); router.push("/login"); }}><LogOut size={17} /></button>
            </div>
          </div>
        </header>
        <main className="px-3 pb-28 pt-4 lg:px-5">{children}</main>
        <nav className="fixed bottom-0 left-0 right-0 z-[60] border-t border-white/10 bg-[#070A12]/85 p-2 backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-5 gap-1">
            {NAV.slice(0, 4).map((n) => { const Icon = n.icon; return <Link key={n.href} href={n.href} className={cn("flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[10px]", path === n.href ? "text-[#75E6FF]" : "text-[#9CA8BA]")}><Icon size={18} />{n.label.split(" ")[0]}</Link>; })}
            <button className="flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[10px] text-[#FFC66D]" onClick={() => setDemoOpen(true)}><FlaskConical size={18} />Demo</button>
          </div>
        </nav>
        <DemoPanel open={demoOpen} onClose={() => setDemoOpen(false)} />
        <CrashModal />
      </div>
    </div>
  );
}
