"use client";
import { cn } from "@/lib/cn";
import { motion } from "framer-motion";
export function GlassCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className={cn("glass p-5", className)}>{children}</motion.section>;
}
