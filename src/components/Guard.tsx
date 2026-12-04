"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDemo } from "@/lib/store";
import Shell from "@/components/Shell";
export default function Guard({ children }: { children: React.ReactNode }) {
  const user = useDemo((s) => s.user);
  const hydrated = useDemo((s) => s.hydrated);
  const router = useRouter();
  useEffect(() => { if (hydrated && !user) router.replace("/login"); }, [hydrated, user, router]);
  if (!hydrated) return <div className="glass m-6 p-10 text-center text-sm text-[#9CA8BA]">Loading RiderGuard demo…</div>;
  if (!user) return null;
  return <Shell>{children}</Shell>;
}
