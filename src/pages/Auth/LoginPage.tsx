import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Activity, ArrowLeft, Eye, EyeOff, Lock, Mail } from "lucide-react";

export default function LoginPage({ onSubmit }: { onSubmit: (name: string, email: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.includes("@")) return setError("Please enter a valid email address.");
    if (password.length < 6) return setError("Password must contain at least 6 characters.");
    setError("");
    onSubmit("", email);
  };

  return (
    <main className="container-page flex min-h-[72vh] items-center justify-center py-14">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-soft md:grid-cols-2">
        <div className="hidden flex-col justify-between bg-gradient-to-br from-teal-700 to-cyan-700 p-12 text-white md:flex"><div><Activity size={42} /><h1 className="mt-9 text-4xl font-black leading-tight">Your health,<br />our priority.</h1><p className="mt-5 leading-7 text-teal-50">Discover hospitals, explore specialties and make informed healthcare choices.</p></div><p className="text-sm text-teal-100">Welcome to CarePoint</p></div>
        <div className="p-7 sm:p-12">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-teal-700"><ArrowLeft size={17} /> Back to Home</Link>
          <div className="mt-8"><span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-600 text-white"><Activity size={25} /></span><h2 className="mt-5 text-3xl font-black">Welcome back</h2><p className="mt-2 text-sm text-slate-500">Login to your CarePoint account.</p></div>
          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block text-sm font-bold text-slate-700">Email address<div className="relative mt-2"><Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-input pl-11" placeholder="you@example.com" required /></div></label>
            <label className="block text-sm font-bold text-slate-700">Password<div className="relative mt-2"><Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} className="form-input pl-11 pr-12" placeholder="At least 6 characters" minLength={6} required /><button type="button" onClick={() => setShowPassword(v => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>
            {error && <p className="text-sm font-semibold text-rose-600">{error}</p>}
            <button className="w-full rounded-xl bg-teal-600 py-3.5 text-sm font-extrabold text-white hover:bg-teal-700">Login to account</button>
          </form>
          <p className="mt-7 text-center text-sm text-slate-500">New to CarePoint? <Link to="/signup" className="font-extrabold text-teal-700">Create account</Link></p>
          <p className="mt-5 text-center text-xs leading-5 text-slate-400">Demo authentication only. Connect Firebase or a secure backend before production.</p>
        </div>
      </div>
    </main>
  );
}
