import { Activity, HeartHandshake, ShieldCheck, Users, Target, Eye } from "lucide-react";

export default function AboutPage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-teal-50 to-cyan-50 py-20">
        <div className="container-page grid items-center gap-10 md:grid-cols-2">
          <div><p className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">About CarePoint</p><h1 className="mt-4 text-4xl font-black leading-tight text-slate-900 sm:text-5xl">Making healthcare discovery easier for everyone.</h1><p className="mt-6 max-w-xl leading-8 text-slate-600">CarePoint is a healthcare discovery website concept designed to help people explore hospitals, specialties and doctor profiles through a simple experience.</p></div>
          <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85" alt="Healthcare team" className="h-80 w-full rounded-3xl object-cover shadow-soft" />
        </div>
      </section>
      <section className="container-page py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm"><span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-50 text-teal-700"><Target size={24} /></span><h2 className="mt-5 text-2xl font-black">Our Mission</h2><p className="mt-3 leading-7 text-slate-600">To make it easier for people to find and understand healthcare options by presenting useful information in a clear, accessible format.</p></div>
          <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm"><span className="grid h-12 w-12 place-items-center rounded-xl bg-cyan-50 text-cyan-700"><Eye size={24} /></span><h2 className="mt-5 text-2xl font-black">Our Vision</h2><p className="mt-3 leading-7 text-slate-600">To build a trusted digital starting point for discovering healthcare facilities and medical professionals.</p></div>
        </div>
        <div className="mt-16 text-center"><p className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">Our values</p><h2 className="mt-3 text-3xl font-black">What guides CarePoint</h2></div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {[{icon:HeartHandshake,title:"People first",desc:"Designing the experience around patients and families."},{icon:ShieldCheck,title:"Clarity",desc:"Presenting information in a straightforward and responsible way."},{icon:Users,title:"Accessibility",desc:"Making healthcare discovery simple across devices."}].map(item => <div key={item.title} className="rounded-2xl bg-slate-50 p-7"><item.icon size={27} className="text-teal-700" /><h3 className="mt-4 font-extrabold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{item.desc}</p></div>)}
        </div>
      </section>
    </main>
  );
}
