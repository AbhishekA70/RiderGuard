"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDemo } from "@/lib/store";
import { toast } from "sonner";
import Link from "next/link";
const schema = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(6) });
export default function RegisterPage() {
  const router = useRouter(); const login = useDemo((s) => s.login);
  const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  return (
    <div className="mx-auto flex min-h-screen max-w-md items-center p-4">
      <form className="glass w-full p-8" onSubmit={handleSubmit((v) => { login(v.email); toast.success("Demo account created (local only)"); router.push("/dashboard"); })}>
        <h1 className="text-2xl font-black">Create demo account</h1>
        <p className="mb-5 text-xs text-[#9CA8BA]">Stored in your browser only.</p>
        <label className="mb-3 block text-xs font-bold">Name<input className="glass-input mt-1" {...register("name")} />{errors.name && <span className="text-[#FF5F72]">{errors.name.message}</span>}</label>
        <label className="mb-3 block text-xs font-bold">Email<input className="glass-input mt-1" {...register("email")} />{errors.email && <span className="text-[#FF5F72]">{errors.email.message}</span>}</label>
        <label className="mb-4 block text-xs font-bold">Password<input type="password" className="glass-input mt-1" {...register("password")} />{errors.password && <span className="text-[#FF5F72]">{errors.password.message}</span>}</label>
        <button className="btn-accent w-full rounded-xl py-2.5 text-sm">Register (demo)</button>
        <p className="mt-3 text-center text-xs text-[#9CA8BA]"><Link href="/login" className="text-[#75E6FF]">Back to login</Link></p>
      </form>
    </div>
  );
}
