import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MapPin, Star, ShieldCheck, CalendarDays } from "lucide-react";
import { hospitals } from "../../data";

export default function HospitalDetailsPage() {
  const { id } = useParams();
  const hospital = hospitals.find(item => item.id === id);

  if (!hospital) {
    return <main className="container-page py-24 text-center"><h1 className="text-3xl font-black">Hospital not found</h1><Link to="/" className="mt-5 inline-block font-bold text-teal-700">Back to home</Link></main>;
  }
  return (
    <main className="container-page py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-teal-700"><ArrowLeft size={17} /> Back to hospitals</Link>
      <div className="mt-7 overflow-hidden rounded-3xl bg-white shadow-soft">
        <img src={hospital.image} alt={hospital.name} className="h-72 w-full object-cover sm:h-96" />
        <div className="p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">{hospital.emergency ? "Emergency care available" : "Hospital profile"}</span><span className="flex items-center gap-1 text-sm font-bold"><Star size={15} className="fill-amber-400 text-amber-400" />{hospital.rating} ({hospital.reviews} reviews)</span></div>
          <h1 className="mt-4 text-3xl font-black sm:text-4xl">{hospital.name}</h1>
          <p className="mt-3 flex items-center gap-2 text-slate-500"><MapPin size={18} />{hospital.location}</p>
          <p className="mt-6 max-w-3xl leading-7 text-slate-600">{hospital.description}</p>
          <h2 className="mt-10 text-xl font-black">Specialties</h2>
          <div className="mt-4 flex flex-wrap gap-2">{hospital.specialties.map(s => <span key={s} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">{s}</span>)}</div>
          <h2 className="mt-10 text-xl font-black">Doctors</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {hospital.doctors.map(doctor => <div key={doctor.id} className="flex gap-4 rounded-2xl border border-slate-100 p-4">
              <img src={doctor.image} alt={doctor.name} className="h-24 w-24 rounded-xl object-cover" />
              <div className="min-w-0"><h3 className="font-extrabold">{doctor.name}</h3><p className="mt-1 text-sm text-teal-700">{doctor.specialty}</p><p className="mt-1 text-xs text-slate-500">{doctor.experience} experience</p><p className="mt-2 text-sm font-bold">Consultation fee: ₹{doctor.fee}</p></div>
            </div>)}
          </div>
          <div className="mt-9 rounded-2xl bg-teal-50 p-5"><p className="flex items-center gap-2 font-bold text-teal-900"><ShieldCheck size={18} /> Please verify availability directly with the hospital.</p><p className="mt-2 text-sm text-teal-800">This sample website does not confirm appointments or provide emergency dispatch.</p></div>
        </div>
      </div>
    </main>
  );
}
