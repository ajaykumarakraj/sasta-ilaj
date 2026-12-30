import { Link } from "react-router-dom";
import { Activity, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-950 text-slate-300">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 text-white">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-600"><Activity size={22} /></span>
            <span className="text-xl font-black">CarePoint</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">Helping people discover healthcare facilities and connect with medical professionals.</p>
        </div>
        <div>
          <h3 className="font-extrabold text-white">Quick Links</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <Link to="/" className="hover:text-teal-300">Home</Link>
            <Link to="/about" className="hover:text-teal-300">About Us</Link>
            <Link to="/contact" className="hover:text-teal-300">Contact Us</Link>
          </div>
        </div>
        <div>
          <h3 className="font-extrabold text-white">For Patients</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <Link to="/#hospitals" className="hover:text-teal-300">Find Hospitals</Link>
            <Link to="/login" className="hover:text-teal-300">Login</Link>
            <Link to="/signup" className="hover:text-teal-300">Create Account</Link>
          </div>
        </div>
        <div>
          <h3 className="font-extrabold text-white">Contact</h3>
          <div className="mt-5 space-y-4 text-sm text-slate-400">
            <p className="flex gap-3"><MapPin size={17} className="shrink-0 text-teal-400" />Aligarh, Uttar Pradesh, India</p>
            <p className="flex gap-3"><Mail size={17} className="shrink-0 text-teal-400" />support@carepoint.example</p>
            <p className="flex gap-3"><Phone size={17} className="shrink-0 text-teal-400" />+91 00000 00000</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CarePoint. All rights reserved.</p>
          <p>Sample project — verify all hospital and contact information before launch.</p>
        </div>
      </div>
    </footer>
  );
}
