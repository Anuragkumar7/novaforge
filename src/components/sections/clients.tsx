"use client";

import { motion } from "framer-motion";
import { clientLogos } from "@/lib/data";

export function Clients() {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500">
          Trusted by product teams worldwide
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {clientLogos.map((logo, i) => (
            <motion.div
              key={logo}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="glass flex h-16 items-center justify-center rounded-2xl text-sm font-semibold tracking-wide text-zinc-400"
            >
              {logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
