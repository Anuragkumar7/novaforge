"use client";

import { motion } from "framer-motion";
import { achievements, timeline, values } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="About"
          title="A studio obsessed with craft and outcomes"
          description="We partner with founders and product teams who care how software feels — not just that it ships."
        />

        <div className="mb-16 grid gap-4 md:grid-cols-3">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-3xl p-6"
            >
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="relative space-y-6 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-gradient-to-b before:from-violet-500 before:via-blue-500 before:to-cyan-400">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -18, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05, duration: 0.55 }}
                className="relative pl-12"
              >
                <span className="absolute left-2 top-2 size-3 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 shadow-[0_0_16px_rgba(124,58,237,0.7)]" />
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/80">
                  {item.year}
                </p>
                <h4 className="mt-1 text-xl font-semibold text-white">{item.title}</h4>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass glow-border h-fit rounded-3xl p-7"
          >
            <h3 className="text-xl font-semibold text-white">Achievements</h3>
            <ul className="mt-5 space-y-4">
              {achievements.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
