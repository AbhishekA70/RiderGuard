"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useCrash } from "@/lib/crash";
import { useDemo } from "@/lib/store";
import { TriangleAlert } from "lucide-react";
import { toast } from "sonner";
export default function CrashModal() {
  const { countdown, cancelCrash, escalate } = useCrash();
  const crashActive = useDemo((s) => s.crashActive);
  const open = !!crashActive;
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[85] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-[#FF5F72]/10 backdrop-blur-sm bg-black/60" />
          <motion.div initial={{ scale: 0.94, y: 14 }} animate={{ scale: 1, y: 0 }} className="glass relative w-full max-w-md border-[#FF5F72]/40 p-6">
            <div className="mb-2 flex items-center gap-2 font-black text-[#FF5F72]"><TriangleAlert size={18} /> DEMO CRASH EVENT</div>
            <p className="text-xs text-[#9CA8BA]">Simulated impact {crashActive?.intensityG}g at {crashActive ? new Date(crashActive.at).toLocaleTimeString() : ""}. No SMS/call was sent. No emergency service contacted.</p>
            <div className="my-4 text-center">
              <div className="text-5xl font-black">{countdown ?? "—"}</div>
              <div className="text-xs text-[#9CA8BA]">{countdown === 0 ? "Demo timeout: in production this would escalate. In demo, nothing is sent." : "seconds to auto-escalate (simulated)"}</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button className="rounded-xl bg-[#42D392] py-2.5 text-sm font-black text-[#06130c]" onClick={() => { cancelCrash(); toast.success("Marked safe — demo dismissed"); }}>I&apos;M SAFE</button>
              <button className="rounded-xl bg-[#FF5F72] py-2.5 text-sm font-black text-white" onClick={() => { escalate(); toast.error("Escalation simulated — nobody contacted"); }}>SIMULATE ESCALATION</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
