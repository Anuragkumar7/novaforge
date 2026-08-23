"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

export function TechStack() {
  return (
    <section id="tech" className="relative scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Modern tools. Battle-tested systems."
          description="We choose technologies for leverage — speed of delivery, long-term maintainability, and operational clarity."
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.02, duration: 0.4 }}
              whileHover={{ y: -6, scale: 1.04 }}
              data-cursor="hover"
              className="glass group relative overflow-hidden rounded-2xl px-4 py-5 text-center"
            >
              <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/30 to-cyan-400/20 text-sm font-semibold text-white">
                {tech.name.slice(0, 2)}
              </div>
              <p className="text-sm font-medium text-white">{tech.name}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {tech.category}
              </p>
              <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-400/10" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
