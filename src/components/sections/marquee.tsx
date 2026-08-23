"use client";

import { marqueeItems } from "@/lib/data";

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section className="relative mt-20 overflow-hidden border-y border-white/10 py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#050505] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#050505] to-transparent" />
      <div className="marquee-track flex w-max gap-10">
        {items.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="text-sm font-medium uppercase tracking-[0.28em] text-zinc-400">
              {item}
            </span>
            <span className="size-1.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
          </div>
        ))}
      </div>
    </section>
  );
}
