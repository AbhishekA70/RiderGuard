"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useDemo } from "@/lib/store";

interface CrashCtx {
  countdown: number | null;
  startCrash: () => void;
  cancelCrash: () => void;
  escalate: () => void;
}
const Ctx = createContext<CrashCtx>({ countdown: null, startCrash: () => {}, cancelCrash: () => {}, escalate: () => {} });
export const useCrash = () => useContext(Ctx);

export function CrashProvider({ children }: { children: React.ReactNode }) {
  const crashActive = useDemo((s) => s.crashActive);
  const addCrash = useDemo((s) => s.addCrash);
  const setCrashActive = useDemo((s) => s.setCrashActive);
  const pushEvent = useDemo((s) => s.pushEvent);
  const pushAlert = useDemo((s) => s.pushAlert);
  const position = useDemo((s) => s.position);
  const [countdown, setCountdown] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = useCallback(() => { if (timer.current) clearInterval(timer.current); timer.current = null; setCountdown(null); }, []);

  const startCrash = useCallback(() => {
    if (useDemo.getState().crashActive) return;
    const ev = { id: `crash-${Date.now()}`, at: new Date().toISOString(), lat: position.lat, lng: position.lng, intensityG: +(4 + Math.random() * 6).toFixed(1), status: "simulated" as const };
    addCrash(ev);
    pushEvent("crash", "Crash alert test (SIMULATED)", `${ev.intensityG}g impact — demo only, no emergency call made`, "critical");
    pushAlert("Crash test event (demo)", "Simulated impact. No SMS/call was sent.", "crash", "critical");
    setCountdown(15);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      setCountdown((c) => {
        if (c === null) return null;
        if (c <= 1) { if (timer.current) clearInterval(timer.current); timer.current = null; return 0; }
        return c - 1;
      });
    }, 1000);
  }, [addCrash, pushEvent, pushAlert, position]);

  const cancelCrash = useCallback(() => {
    clear();
    const a = useDemo.getState().crashActive;
    if (a) { setCrashActive({ ...a, status: "dismissed" }); useDemo.setState((s) => ({ crashes: s.crashes.map((c) => (c.id === a.id ? { ...c, status: "dismissed" as const } : c)) })); }
    setCrashActive(null);
    pushEvent("crash", "Crash test dismissed — I'M SAFE", "Demo cancelled by user", "info");
  }, [clear, setCrashActive, pushEvent]);

  const escalate = useCallback(() => {
    clear();
    const a = useDemo.getState().crashActive;
    if (a) { useDemo.setState((s) => ({ crashes: s.crashes.map((c) => (c.id === a.id ? { ...c, status: "escalated" as const } : c)) })); }
    setCrashActive(null);
    pushEvent("crash", "Emergency escalation SIMULATED", "Demo only — nobody was contacted", "critical");
    pushAlert("Emergency escalation (simulated)", "Demo workflow only. No call/SMS sent.", "crash", "critical");
  }, [clear, setCrashActive, pushEvent, pushAlert]);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  const value = useMemo(() => ({ countdown, startCrash, cancelCrash, escalate }), [countdown, startCrash, cancelCrash, escalate]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
