
import {
  Search,
  MapPin,
  Star,
  ShieldCheck,
  Clock3,
  ArrowRight,
  Stethoscope,
  HeartPulse,
  Activity,
  CheckCircle2,
  Building2,
  Sparkles,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { Hospital } from "../../types";

interface Props {
  search: string;
  setSearch: (value: string) => void;
  specialty: string;
  setSpecialty: (value: string) => void;
  filtered: Hospital[];
  onSelectHospital: (hospital: Hospital) => void;
}

const specialties = [
  "All specialties",
  "Cardiology",
  "Orthopedics",
  "Neurology",
  "General Medicine",
  "Pediatrics",
  "Dermatology",
];

const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Information",
    desc: "Explore hospital profiles and healthcare information with clarity.",
  },
  {
    icon: Clock3,
    title: "Save Your Time",
    desc: "Find hospitals and specialties with simple search and filters.",
  },
  {
    icon: HeartPulse,
    title: "Better Healthcare Discovery",
    desc: "Discover healthcare facilities and specialists in one place.",
  },
];

export default function HomePage({
  search,
  setSearch,
  specialty,
  setSpecialty,
  filtered,
}: Props) {
  return (
    <main className="overflow-hidden bg-[#f8fbfc]">

      {/* HERO SECTION */}
      <section className="relative bg-[#062e35] text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -right-32 -top-40 h-[550px] w-[550px] rounded-full border border-teal-300/30" />
          <div className="absolute -right-16 -top-24 h-[400px] w-[400px] rounded-full border border-teal-300/30" />
          <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-teal-500/20 blur-[120px]" />
        </div>

        <div className="container-page relative grid min-h-[650px] items-center gap-14 py-20 lg:grid-cols-2 lg:py-24">

          <div className="z-10">
            {/* <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-4 py-2 text-xs font-bold tracking-wide text-teal-200">
              <Sparkles size={15} />
              YOUR HEALTHCARE DISCOVERY PARTNER
            </div> */}

            {/* <h1 className="mt-8 max-w-2xl text-5xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Your health.
              <br />
              Your care.
              <br />
              <span className="text-teal-300">Your choice.</span>
            </h1> */}

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Discover trusted hospitals, explore medical specialties and
              find the right healthcare options for you and your family.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#hospitals"
                className="inline-flex items-center gap-3 rounded-xl bg-teal-400 px-7 py-4 text-sm font-extrabold text-[#062e35] shadow-xl shadow-teal-900/30 transition hover:-translate-y-1 hover:bg-teal-300"
              >
                Explore Hospitals  working condition m h code
                <ArrowRight size={18} />
              </a>

              <Link
                to="/about"
                className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Discover CarePoint
              </Link>
            </div>

            <div className="mt-14 grid max-w-lg grid-cols-3 gap-5 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-black text-white">24/7</p>
                <p className="mt-2 text-xs text-slate-400">Care discovery</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">Easy</p>
                <p className="mt-2 text-xs text-slate-400">Hospital search</p>
              </div>
              <div>
                <p className="text-3xl font-black text-white">Simple</p>
                <p className="mt-2 text-xs text-slate-400">Healthcare access</p>
              </div>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative z-10 mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -inset-5 rounded-[40px] bg-teal-400/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/10 p-2 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=90"
                alt="Healthcare professional with patient"
                className="h-[400px] w-full rounded-[26px] object-cover sm:h-[470px]"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/30 bg-white/90 p-5 text-slate-900 shadow-2xl backdrop-blur-xl sm:left-8 sm:right-8">
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-100 text-teal-700">
                    <HeartPulse size={25} />
                  </div>
                  <div>
                    <p className="font-extrabold">Healthcare starts here</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Find care that fits your needs.
                    </p>
                  </div>
                  <CheckCircle2 className="ml-auto shrink-0 text-teal-600" size={23} />
                </div>
              </div>
            </div>

            <div className="absolute -right-4 -top-5 hidden rounded-2xl bg-white p-4 text-slate-900 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                  <Building2 size={23} />
                </div>
                <div>
                  <p className="text-sm font-extrabold">Find Hospitals</p>
                  <p className="text-xs text-slate-500">Explore nearby care</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section className="relative z-20 -mt-1">
        <div className="container-page">
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_20px_70px_rgba(15,60,70,0.10)] sm:p-9">
            <div className="mb-6">
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
                FIND THE RIGHT CARE
              </p>
              <h2 className="mt-2 text-2xl font-black text-slate-900">
                Search hospitals & specialties
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto]">
              <div>
                <label className="mb-2 block text-xs font-bold text-slate-600">
                  Hospital or location
                </label>
                <div className="relative">
                  <Search
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-600"
                    size={19}
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search hospital or city..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-slate-600">
                  Medical specialty
                </label>
                <div className="relative">
                  <Stethoscope
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-600"
                    size={19}
                  />
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                  >
                    {specialties.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-end">
                <a
                  href="#hospitals"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#087e80] px-8 py-4 text-sm font-extrabold text-white transition hover:bg-[#06686a] md:w-auto"
                >
                  Search Now
                  <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOSPITALS SECTION */}
      <section
        id="hospitals"
        className="container-page scroll-mt-28 py-24"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
              <span className="h-1.5 w-6 rounded-full bg-teal-500" />
              EXPLORE HEALTHCARE
            </div>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Discover hospitals
              <span className="text-teal-600"> near you</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Explore hospital profiles, available specialties and healthcare
              facilities to make a more informed choice.
            </p>
          </div>

          <div className="rounded-xl border border-teal-100 bg-teal-50 px-5 py-3 text-sm font-bold text-teal-800">
            {filtered.length} hospitals found
          </div>
        </div>

        <div className="mt-11 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((hospital) => (
            <article
              key={hospital.id}
              className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_8px_35px_rgba(15,60,70,0.05)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(15,60,70,0.13)]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={hospital.image}
                  alt={hospital.name}
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute left-4 top-4 rounded-full border border-white/50 bg-white/90 px-3 py-2 text-xs font-extrabold text-teal-800 shadow-sm backdrop-blur">
                  {hospital.emergency ? "Emergency Care" : "Healthcare Centre"}
                </div>

                <div className="absolute bottom-4 right-4 flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-sm font-extrabold text-slate-900 shadow-lg">
                  <Star size={15} className="fill-amber-400 text-amber-400" />
                  {hospital.rating}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-extrabold leading-snug text-slate-900 transition group-hover:text-teal-700">
                  {hospital.name}
                </h3>

                <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={16} className="shrink-0 text-teal-600" />
                  {hospital.location}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {hospital.specialties.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-100"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/hospital/${hospital.id}`}
                  className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-extrabold text-teal-700 transition hover:text-teal-900"
                >
                  View Hospital Details
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-50 transition group-hover:bg-teal-600 group-hover:text-white">
                    <ArrowRight size={17} />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">
            <Stethoscope
              className="mx-auto text-slate-400"
              size={40}
            />
            <h3 className="mt-5 text-lg font-extrabold text-slate-800">
              No hospitals found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another hospital name, location or specialty.
            </p>
          </div>
        )}
      </section>

      {/* WHY CAREPOINT */}
      <section className="relative overflow-hidden bg-white py-24">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-teal-50 blur-3xl" />

        <div className="container-page relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[.2em] text-teal-700">
              WHY CHOOSE CAREPOINT
            </span>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Healthcare discovery,
              <span className="text-teal-600"> made simpler.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-500">
              We make it easier to explore healthcare facilities and find
              useful information for your healthcare journey.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {features.map((item, index) => (
              <div
                key={item.title}
                className="group rounded-3xl border border-slate-100 bg-[#f8fbfc] p-8 transition duration-300 hover:-translate-y-2 hover:border-teal-200 hover:bg-white hover:shadow-xl"
              >
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-100 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
                  <item.icon size={26} />
                </div>

                <p className="mt-7 text-xs font-bold text-teal-700">
                  0{index + 1} / CAREPOINT
                </p>

                <h3 className="mt-3 text-xl font-extrabold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="container-page py-20">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#063b43] to-[#087e80] px-8 py-14 text-center text-white shadow-xl sm:px-14 sm:py-16">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/10">
              <HeartPulse size={29} />
            </div>

            <h2 className="mt-6 text-3xl font-black sm:text-4xl">
              Start your healthcare journey today.
            </h2>

            <p className="mt-5 leading-8 text-teal-50/80">
              Explore hospitals, discover specialties and get the information
              you need to make your next healthcare decision.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="#hospitals"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-teal-800 transition hover:-translate-y-1 hover:bg-teal-50"
              >
                Explore Hospitals
                <ArrowRight size={17} />
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Phone size={16} />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
