import { useMemo, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { hospitals } from "./data";
import { useAuth } from "./context/AuthContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Toast from "./components/common/Toast";
import HomePage from "./pages/Home/HomePage";
import HospitalDetailsPage from "./pages/HospitalDetails/HospitalDetailsPage";
import AboutPage from "./pages/About/AboutPage";
import ContactPage from "./pages/Contact/ContactPage";
import LoginPage from "./pages/Auth/LoginPage";
import SignupPage from "./pages/Auth/SignupPage";

export default function App() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All specialties");
  const [toast, setToast] = useState("");

  const filtered = useMemo(() => hospitals.filter(hospital => {
    const q = search.toLowerCase();
    const matchesText = !q ||
      hospital.name.toLowerCase().includes(q) ||
      hospital.location.toLowerCase().includes(q) ||
      hospital.specialties.some(item => item.toLowerCase().includes(q)) ||
      hospital.doctors.some(doctor => doctor.name.toLowerCase().includes(q));
    const matchesSpecialty = specialty === "All specialties" || hospital.specialties.includes(specialty);
    return matchesText && matchesSpecialty;
  }), [search, specialty]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  const handleAuth = (name: string, email: string) => {
    login(name, email);
    navigate("/");
    notify(`Welcome, ${name || email.split("@")[0]}!`);
  };

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-slate-900">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage search={search} setSearch={setSearch} specialty={specialty} setSpecialty={setSpecialty} filtered={filtered} onSelectHospital={() => undefined} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage onSubmit={handleAuth} />} />
        <Route path="/signup" element={<SignupPage  />} />
        <Route path="/hospital/:id" element={<HospitalDetailsPage />} />
        <Route path="*" element={<main className="container-page py-24 text-center"><h1 className="text-3xl font-black">Page not found</h1><button onClick={() => navigate("/")} className="mt-5 rounded-xl bg-teal-600 px-5 py-3 font-bold text-white">Go to Home</button></main>} />
      </Routes>
      <Footer />
      <Toast message={toast} />
    </div>
  );
}
