import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Spice & Ember — Restaurant Demo",
  description: "Sample restaurant website by NovaForge for client presentations.",
};

const dishes = [
  {
    name: "Ember Butter Chicken",
    price: "₹420",
    note: "Slow-fired, charcoal finish",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Saffron Biryani",
    price: "₹380",
    note: "Dum cooked, rose & mint",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Tandoor Platter",
    price: "₹560",
    note: "For two · chef's selection",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
  },
];

export default function SpiceEmberDemo() {
  return (
    <div className="bg-[#120c0a] font-[family-name:var(--font-space-grotesk)] text-[#f6efe6]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="text-lg font-semibold tracking-tight">
          Spice <span className="text-amber-400">&</span> Ember
        </div>
        <nav className="hidden gap-6 text-sm text-[#d8cfc3] md:flex">
          <a href="#menu" className="hover:text-white">
            Menu
          </a>
          <a href="#space" className="hover:text-white">
            The Space
          </a>
          <a href="#reserve" className="hover:text-white">
            Reserve
          </a>
        </nav>
        <a
          href="#reserve"
          className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-[#1a100c]"
        >
          Book a table
        </a>
      </header>

      <section className="relative min-h-[78vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
          alt="Spice and Ember dining room"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120c0a] via-[#120c0a]/75 to-transparent" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 md:justify-center md:pb-0">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
            New Delhi · Dinner from 7 PM
          </p>
          <h1 className="mt-4 max-w-xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Fire, spice, and slow evenings.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#d8cfc3]">
            A modern Indian restaurant built for mood and memory — charcoal kitchens, saffron
            light, and tables worth dressing up for.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#reserve"
              className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-[#1a100c]"
            >
              Reserve tonight
            </a>
            <a
              href="#menu"
              className="rounded-full border border-white/20 px-6 py-3 text-sm text-white"
            >
              Explore menu
            </a>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-semibold md:text-4xl">Signature plates</h2>
        <p className="mt-3 max-w-lg text-[#cbbfaf]">
          A short, focused menu — every dish designed around heat, aroma, and shareability.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {dishes.map((dish) => (
            <article key={dish.name} className="overflow-hidden rounded-[28px] bg-[#1c1410]">
              <div className="relative aspect-[4/3]">
                <Image src={dish.image} alt={dish.name} fill className="object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold">{dish.name}</h3>
                  <span className="text-amber-300">{dish.price}</span>
                </div>
                <p className="mt-2 text-sm text-[#cbbfaf]">{dish.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="space" className="border-y border-white/10 bg-[#1a120e] py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Designed for long dinners</h2>
            <p className="mt-4 text-[#cbbfaf] leading-relaxed">
              Low light, brass accents, open kitchen energy. Perfect for anniversaries, client
              dinners, and the kind of night that stretches past dessert.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-[#d8cfc3]">
              <li>· 48 covers · private dining for 10</li>
              <li>· Hauz Khas · valet on weekends</li>
              <li>· Vegetarian tasting menu available</li>
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80"
              alt="Restaurant ambience"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section id="reserve" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-[32px] bg-gradient-to-br from-amber-400 to-orange-500 p-8 text-[#1a100c] md:p-12">
          <h2 className="text-3xl font-semibold md:text-4xl">Reserve your table</h2>
          <p className="mt-3 max-w-lg text-[#3b2416]">
            Sample booking form for client demos — connects to your CRM or WhatsApp in a real build.
          </p>
          <form className="mt-8 grid gap-3 md:grid-cols-2">
            <input
              className="rounded-2xl border-0 bg-white/80 px-4 py-3 text-sm outline-none"
              placeholder="Full name"
            />
            <input
              className="rounded-2xl border-0 bg-white/80 px-4 py-3 text-sm outline-none"
              placeholder="Phone"
            />
            <input
              type="date"
              className="rounded-2xl border-0 bg-white/80 px-4 py-3 text-sm outline-none"
            />
            <select className="rounded-2xl border-0 bg-white/80 px-4 py-3 text-sm outline-none">
              <option>2 guests</option>
              <option>4 guests</option>
              <option>6 guests</option>
            </select>
            <button
              type="button"
              className="rounded-2xl bg-[#1a100c] px-4 py-3 text-sm font-semibold text-amber-300 md:col-span-2"
            >
              Request reservation
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-[#9d9083]">
        Spice & Ember demo · Built by NovaForge for client presentations
      </footer>
    </div>
  );
}
