import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Activity, Menu, X, UserRound } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-semibold transition hover:text-teal-700 ${isActive ? "text-teal-700" : "text-slate-600"}`;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="container-page flex h-[76px] items-center justify-between">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-600 text-white"><Activity size={23} /></span>
          <span className="text-xl font-black tracking-tight text-slate-900">Care<span className="text-teal-600">Point</span></span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About Us</NavLink>
          <NavLink to="/contact" className={navClass}>Contact Us</NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-600"><UserRound size={17} />{user.name}</span>
              <button onClick={logout} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 hover:border-teal-600 hover:text-teal-700">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-2 text-sm font-bold text-slate-700 hover:text-teal-700">Login</Link>
              <Link to="/signup" className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-teal-700">Sign Up</Link>
            </>
          )}
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden" aria-label="Toggle menu">
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-lg md:hidden">
          <nav className="flex flex-col gap-4">
            <Link to="/" onClick={closeMenu} className="font-semibold text-slate-700">Home</Link>
            <Link to="/about" onClick={closeMenu} className="font-semibold text-slate-700">About Us</Link>
            <Link to="/contact" onClick={closeMenu} className="font-semibold text-slate-700">Contact Us</Link>
            {user ? (
              <button onClick={() => { logout(); closeMenu(); }} className="text-left font-semibold text-slate-700">Logout</button>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu} className="font-semibold text-slate-700">Login</Link>
                <Link to="/signup" onClick={closeMenu} className="font-semibold text-teal-700">Sign Up</Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
