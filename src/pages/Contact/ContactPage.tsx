import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <main className="container-page py-16">
      <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">Contact us</p><h1 className="mt-3 text-4xl font-black text-slate-900">We would love to hear from you.</h1><p className="mt-4 leading-7 text-slate-500">Have a question or feedback? Send us a message using the form below.</p></div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div className="rounded-3xl bg-teal-700 p-8 text-white">
          <h2 className="text-2xl font-black">Get in touch</h2><p className="mt-3 text-sm leading-7 text-teal-100">These are placeholder contact details for this starter project. Replace them with your verified business information.</p>
          <div className="mt-9 space-y-6">
            <p className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10"><MapPin size={20} /></span><span><b className="block">Address</b><span className="mt-1 block text-sm text-teal-100">Aligarh, Uttar Pradesh, India</span></span></p>
            <p className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10"><Mail size={20} /></span><span><b className="block">Email</b><span className="mt-1 block text-sm text-teal-100">support@carepoint.example</span></span></p>
            <p className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10"><Phone size={20} /></span><span><b className="block">Phone</b><span className="mt-1 block text-sm text-teal-100">+91 00000 00000</span></span></p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-100 bg-white p-7 shadow-soft sm:p-9">
          <h2 className="text-2xl font-black">Send a message</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold text-slate-700">Full name<input className="form-input mt-2" placeholder="Your name" required /></label>
            <label className="text-sm font-bold text-slate-700">Email address<input type="email" className="form-input mt-2" placeholder="you@example.com" required /></label>
          </div>
          <label className="mt-5 block text-sm font-bold text-slate-700">Subject<input className="form-input mt-2" placeholder="How can we help?" required /></label>
          <label className="mt-5 block text-sm font-bold text-slate-700">Message<textarea className="form-input mt-2 min-h-36 resize-y" placeholder="Write your message..." required /></label>
          {submitted && <p role="status" className="mt-4 rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-800">Demo only: the form has not sent or stored your message. Connect a backend to receive enquiries.</p>}
          <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-extrabold text-white hover:bg-teal-700"><Send size={17} /> Send Message</button>
        </form>
      </div>
    </main>
  );
}
