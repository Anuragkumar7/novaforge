"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

export function Testimonials() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative scroll-mt-28 overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by teams shipping serious products"
          description="Founders and product leaders who needed more than another vendor — they needed a partner."
        />
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#050505] to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#050505] to-transparent md:w-32" />

        <motion.div
          className="flex w-max gap-5 px-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        >
          {loop.map((item, i) => (
            <article
              key={`${item.name}-${i}`}
              className="glass w-[320px] shrink-0 rounded-3xl p-6 md:w-[380px]"
            >
              <p className="text-sm leading-relaxed text-zinc-300">&ldquo;{item.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  width={44}
                  height={44}
                  className="rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.role}, {item.company}
                  </p>
                </div>
                <div className="ml-auto rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-wider text-zinc-400">
                  {item.company}
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
