"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";

function levelFor(index: number) {
  const wave = Math.sin(index * 0.35) + Math.cos(index * 0.11);
  if (wave > 1.2) return 4;
  if (wave > 0.5) return 3;
  if (wave > -0.2) return 2;
  if (wave > -0.9) return 1;
  return 0;
}

const colors = [
  "bg-white/5",
  "bg-violet-900/70",
  "bg-violet-700/80",
  "bg-fuchsia-500/80",
  "bg-cyan-400/90",
];

export function GithubGraph() {
  const cells = Array.from({ length: 84 }, (_, i) => levelFor(i + 3));

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Activity"
          title="Consistency compounds"
          description="A stylized contribution graph — representing the cadence we bring to client repositories every week."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass mx-auto max-w-4xl rounded-3xl p-6"
        >
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: "repeat(21, minmax(0, 1fr))" }}
          >
            {cells.map((level, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.008 }}
                className={`aspect-square rounded-[4px] ${colors[level]}`}
              />
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>Less</span>
            <div className="flex gap-1">
              {colors.map((color) => (
                <span key={color} className={`size-3 rounded-[3px] ${color}`} />
              ))}
            </div>
            <span>More</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
