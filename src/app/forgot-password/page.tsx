"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import Link from "next/link";
const schema = z.object({ email: z.string().email() });
export default function ForgotPage() {
  const { register, handleSubmit } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  return (
    <div className="mx-auto flex min-h-screen max-w-md items-center p-4">
      <form className="glass w-full p-8" onSubmit={handleSubmit(() => toast.success("Demo reset link simulated — check console (no email sent)."))}>
        <h1 className="text-2xl font-black">Reset password</h1>
        <p className="mb-5 text-xs text-[#9CA8BA]">Demo only — no email is actually sent.</p>
        <label className="mb-4 block text-xs font-bold">Email<input className="glass-input mt-1" {...register("email")} /></label>
        <button className="btn-accent w-full rounded-xl py-2.5 text-sm">Send reset link (demo)</button>
        <p className="mt-3 text-center text-xs text-[#9CA8BA]"><Link href="/login" className="text-[#75E6FF]">Back to login</Link></p>
      </form>
    </div>
  );
}
