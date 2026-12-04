"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
export function GlassModal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
          <motion.div role="dialog" aria-modal="true" aria-label={title} initial={{ scale: 0.95, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }}
            className={`glass relative z-10 w-full ${wide ? "max-w-3xl" : "max-w-md"} max-h-[90vh] overflow-y-auto scroll-thin p-6`}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">{title}</h2>
              <button onClick={onClose} aria-label="Close dialog" className="btn-ghost rounded-lg px-2.5 py-1 text-sm">✕</button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export function Confirm({ open, onClose, onYes, title, body }: { open: boolean; onClose: () => void; onYes: () => void; title: string; body: string }) {
  return (
    <GlassModal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-[#9CA8BA]">{body}</p>
      <div className="mt-5 flex justify-end gap-2">
        <button className="btn-ghost rounded-xl px-4 py-2 text-sm" onClick={onClose}>Cancel</button>
        <button className="rounded-xl bg-[#FF5F72] px-4 py-2 text-sm font-bold text-white" onClick={() => { onYes(); onClose(); }}>Confirm</button>
      </div>
    </GlassModal>
  );
}
export function useCountdownLabel(s: string | null) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  return now ? s : s;
}
