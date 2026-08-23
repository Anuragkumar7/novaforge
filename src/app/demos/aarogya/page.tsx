import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Aarogya Care — Clinic Demo",
  description: "Sample healthcare clinic website by NovaForge for client presentations.",
};

const doctors = [
  {
    name: "Dr. Meera Kapoor",
    role: "General Physician",
    years: "12 yrs",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dr. Arjun Sethi",
    role: "Cardiologist",
    years: "15 yrs",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dr. Nisha Verma",
    role: "Pediatrician",
    years: "9 yrs",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
  },
];

export default function AarogyaDemo() {
  return (
    <div className="bg-[#f4fbfa] font-[family-name:var(--font-inter)] text-slate-800">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-2xl bg-teal-600 text-sm font-bold text-white">
            A
          </span>
          <span className="text-lg font-semibold text-slate-900">Aarogya Care</span>
        </div>
        <nav className="hidden gap-6 text-sm text-slate-600 md:flex">
          <a href="#services">Services</a>
          <a href="#doctors">Doctors</a>
          <a href="#book">Appointments</a>
        </nav>
        <a
          href="#book"
          className="rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Book visit
        </a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-10 md:grid-cols-2 md:pt-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-700">
            Multispecialty clinic · New Delhi
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-slate-900 md:text-6xl">
            Care that feels calm, clear, and close by.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600">
            Same-day appointments, digital prescriptions, and specialists who explain things in
            plain language — for families across Delhi NCR.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#book"
              className="rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white"
            >
              Book appointment
            </a>
            <a
              href="tel:+918957990220"
              className="rounded-full border border-teal-700/20 bg-white px-6 py-3 text-sm font-medium text-teal-800"
            >
              Call clinic
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {[
              ["4.9★", "Patient rating"],
              ["18+", "Specialists"],
              ["7 AM", "Opens daily"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl bg-white p-4 shadow-sm shadow-teal-900/5">
                <p className="text-xl font-semibold text-slate-900">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] bg-teal-100 md:aspect-square">
          <Image
            src="https://images.unsplash.com/photo-1631217868264-e5b90bb9e57b?auto=format&fit=crop&w=1200&q=80"
            alt="Clinic consultation"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      <section id="services" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-semibold text-slate-900">Services people actually need</h2>
          <p className="mt-3 max-w-xl text-slate-600">
            Built as a sample clinic site — clean IA, fast booking, zero medical jargon overload.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {[
              "General consultation",
              "Diagnostics & labs",
              "Child wellness",
              "Heart check-ups",
              "Vaccinations",
              "Women's health",
              "Physiotherapy",
              "Health packages",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-teal-100 bg-[#f4fbfa] px-4 py-5 text-sm font-medium text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="doctors" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-semibold text-slate-900">Meet the doctors</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {doctors.map((doc) => (
              <article key={doc.name} className="overflow-hidden rounded-[28px] bg-white shadow-sm">
                <div className="relative aspect-[4/3]">
                  <Image src={doc.image} alt={doc.name} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-slate-900">{doc.name}</h3>
                  <p className="text-sm text-teal-700">{doc.role}</p>
                  <p className="mt-2 text-xs text-slate-500">{doc.years} experience</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="bg-teal-700 py-20 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold">Book in under a minute</h2>
              <p className="mt-3 text-teal-50/90">
                Demo appointment form for client walkthroughs. In production this syncs with your
                clinic calendar and SMS reminders.
              </p>
            </div>
            <form className="grid gap-3 rounded-[28px] bg-white p-6 text-slate-800">
              <input className="rounded-2xl border border-slate-200 px-4 py-3 text-sm" placeholder="Patient name" />
              <input className="rounded-2xl border border-slate-200 px-4 py-3 text-sm" placeholder="Phone number" />
              <select className="rounded-2xl border border-slate-200 px-4 py-3 text-sm">
                <option>General Physician</option>
                <option>Cardiologist</option>
                <option>Pediatrician</option>
              </select>
              <input type="date" className="rounded-2xl border border-slate-200 px-4 py-3 text-sm" />
              <button
                type="button"
                className="rounded-2xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white"
              >
                Confirm appointment
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="px-6 py-8 text-center text-sm text-slate-500">
        Aarogya Care demo · Built by NovaForge for client presentations
      </footer>
    </div>
  );
}
