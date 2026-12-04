"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useDemo } from "@/lib/store";
import { useCrash } from "@/lib/crash";
import { Confirm } from "@/components/glass/modal";
import { toast } from "sonner";
export default function DemoPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const s = useDemo();
  const { startCrash } = useCrash();
  const [confirmReset, setConfirmReset] = useState(false);
  const btn = "btn-ghost rounded-xl px-3 py-2 text-left text-xs font-semibold hover:text-white";
  const act = (fn: () => void, msg: string) => () => { fn(); toast.info(msg + " (demo)"); };
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[75]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/50" onClick={onClose} />
            <motion.div initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 80, opacity: 0 }}
              className="glass absolute right-3 top-20 max-h-[75vh] w-72 overflow-y-auto scroll-thin p-4">
              <div className="mb-2 flex items-center justify-between"><h3 className="text-sm font-black tracking-wide">DEMO CONTROL</h3><button onClick={onClose} aria-label="Close demo panel" className="btn-ghost rounded-lg px-2 py-1 text-xs">✕</button></div>
              <p className="mb-3 text-[11px] text-[#9CA8BA]">Simulated actions update shared state. No hardware affected.</p>
              <div className="grid gap-1.5">
                <button className={btn} onClick={act(() => s.setTracking(true), "GPS simulation started")}>Start GPS simulation</button>
                <button className={btn} onClick={act(() => s.setTracking(false), "GPS simulation stopped")}>Stop GPS simulation</button>
                <button className={btn} onClick={act(() => s.setIgnition(true), "Ignition ON")}>Simulate ignition ON</button>
                <button className={btn} onClick={act(() => s.setIgnition(false), "Ignition OFF")}>Simulate ignition OFF</button>
                <button className={btn} onClick={act(() => { s.pushEvent("movement", "Vehicle moved", "Simulated shake", "warning"); s.pushAlert("Movement detected", "Simulated (demo).", "movement", "warning"); }, "Movement simulated")}>Simulate movement</button>
                <button className={btn} onClick={act(() => s.setDevice("RG-FCAM-001", "offline"), "Front camera offline")}>Front cam disconnect</button>
                <button className={btn} onClick={act(() => { s.setDevice("RG-FCAM-001", "online"); s.setDevice("RG-RCAM-001", "online"); s.setDevice("RG-GPS-001", "online"); s.setDevice("RG-4G-001", "online"); }, "Devices reconnected")}>Reconnect devices</button>
                <button className={btn} onClick={act(() => s.setDevice("RG-GPS-001", "offline"), "GPS offline")}>Device disconnect</button>
                <button className={btn} onClick={act(() => { s.pushEvent("geofence", "Geofence entered", "Home Zone (simulated)", "info"); }, "Geofence entry simulated")}>Simulate geofence entry</button>
                <button className={btn} onClick={act(() => { s.setBattery(14); s.pushAlert("Low battery", "Tracker 14% (simulated).", "battery", "warning"); }, "Battery warning")}>Simulate battery warning</button>
                <button className="rounded-xl border border-[#FF5F72]/40 bg-[#FF5F72]/10 px-3 py-2 text-left text-xs font-bold text-[#FF5F72]" onClick={() => { onClose(); startCrash(); toast.error("Crash simulation started (demo)"); }}>Simulate crash event</button>
                <button className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-left text-xs font-bold" onClick={() => setConfirmReset(true)}>RESET ALL DEMO DATA</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Confirm open={confirmReset} onClose={() => setConfirmReset(false)} onYes={() => { s.resetAll(); toast.success("Demo data reset"); }} title="Reset demo data?" body="This restores the initial simulated scenario. Your login session is kept." />
    </>
  );
}
