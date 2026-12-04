"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useDemo } from "@/lib/store";
import { DEMO_EMAIL, DEMO_PASS, isDemoCreds } from "@/lib/auth";
import { toast } from "sonner";
import Link from "next/link";

const schema = z.object({ email: z.string().email("Enter a valid email"), password: z.string().min(6, "Minimum 6 characters"), remember: z.boolean().optional() });

export default function LoginPage() {
  const router = useRouter();
  const login = useDemo((s) => s.login);
  const [show, setShow] = useState(false);
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: { email: "", password: "", remember: true } });
  const onSubmit = (v: z.infer<typeof schema>) => {
    if (isDemoCreds(v.email, v.password)) { login(v.email); toast.success("Welcome back, Abhishek (demo)"); router.push("/dashboard"); }
    else toast.error("Demo only: use the demo credentials below.");
  };
  const demo = () => { login(DEMO_EMAIL); toast.success("Demo login successful"); router.push("/dashboard"); };
  return (
    <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-6 p-4 lg:grid-cols-2">
      <div className="hidden lg:block">
        <div className="glass p-10">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#75E6FF] to-[#A78BFA] text-2xl font-black text-[#06121a]">R</div>
          <h1 className="text-4xl font-black leading-tight">RIDERGUARD<br /><span className="bg-gradient-to-r from-[#75E6FF] to-[#A78BFA] bg-clip-text text-transparent">Smart Ride Protection</span></h1>
          <p className="mt-3 text-sm text-[#9CA8BA]">GPS tracking, dual dashcam, crash simulation, geofencing and theft alerts — interactive frontend demo for the TVS Apache RTR 310.</p>
          <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs">
            {[["GPS", "Simulated"], ["Dashcam", "Demo footage"], ["Crash", "Test only"]].map(([a, b]) => (
              <div key={a} className="rounded-xl border border-white/10 bg-white/5 p-3"><div className="font-black text-white">{a}</div><div className="text-[#9CA8BA]">{b}</div></div>
            ))}
          </div>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="glass mx-auto w-full max-w-md p-6 sm:p-8">
        <div className="mb-1 flex items-center gap-2 text-sm font-black tracking-widest"><ShieldCheck size={16} className="text-[#75E6FF]" /> RIDERGUARD</div>
        <h2 className="text-2xl font-black">Welcome back</h2>
        <p className="mb-5 text-xs text-[#9CA8BA]">Demonstration-only authentication. No real security.</p>
        <label className="mb-3 block text-xs font-bold">Email<input className="glass-input mt-1" placeholder={DEMO_EMAIL} {...register("email")} />{errors.email && <span className="text-[#FF5F72]">{errors.email.message}</span>}</label>
        <label className="mb-3 block text-xs font-bold">Password
          <span className="relative mt-1 block"><input type={show ? "text" : "password"} className="glass-input pr-11" placeholder="••••••••" {...register("password")} />
          <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#9CA8BA]">{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></span>
          {errors.password && <span className="text-[#FF5F72]">{errors.password.message}</span>}
        </label>
        <div className="mb-4 flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-[#9CA8BA]"><input type="checkbox" {...register("remember")} defaultChecked /> Remember me</label>
          <Link href="/forgot-password" className="text-[#75E6FF]">Forgot password?</Link>
        </div>
        <button className="btn-accent w-full rounded-xl py-2.5 text-sm" type="submit">Sign in</button>
        <button type="button" onClick={demo} className="btn-ghost mt-2 w-full rounded-xl py-2.5 text-sm font-bold">Demo Login — one click</button>
        <button type="button" onClick={() => toast.info("Google sign-in is a nonfunctional placeholder in this demo.")} className="btn-ghost mt-2 w-full rounded-xl py-2.5 text-sm">Continue with Google (placeholder)</button>
        <div className="mt-4 rounded-xl border border-[#FFC66D]/30 bg-[#FFC66D]/10 p-3 text-xs">Demo credentials<br /><b>Email:</b> {DEMO_EMAIL}<br /><b>Password:</b> {DEMO_PASS}<br /><button type="button" className="mt-1 text-[#75E6FF] underline" onClick={() => { setValue("email", DEMO_EMAIL); setValue("password", DEMO_PASS); }}>Autofill credentials</button></div>
        <p className="mt-3 text-center text-xs text-[#9CA8BA]">No account? <Link href="/register" className="text-[#75E6FF]">Create demo account</Link></p>
      </form>
    </div>
  );
}
