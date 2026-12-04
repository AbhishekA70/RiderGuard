"use client";
import { useEffect } from "react";
import { useDemo } from "@/lib/store";
import { CrashProvider } from "@/lib/crash";
export default function Providers({ children }: { children: React.ReactNode }) {
  const setHydrated = useDemo((s) => s.setHydrated);
  useEffect(() => { setHydrated(); }, [setHydrated]);
  useEffect(() => {
    const p = useDemo.getState().prefs;
    document.documentElement.style.setProperty("--accent", p.accent);
    document.documentElement.dataset.theme = p.theme;
  }, []);
  return <CrashProvider>{children}</CrashProvider>;
}
