"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
export default function Home() {
  const router = useRouter();
  useEffect(() => { router.replace("/dashboard"); }, [router]);
  return <div className="glass m-6 p-10 text-center text-sm text-[#9CA8BA]">Loading RiderGuard demo…</div>;
}
