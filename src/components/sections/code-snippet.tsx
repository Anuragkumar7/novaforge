"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";

const lines = [
  { token: "keyword", text: "export async function" },
  { token: "fn", text: " launchProduct" },
  { token: "plain", text: "(" },
  { token: "param", text: "brief" },
  { token: "plain", text: ": " },
  { token: "type", text: "ProductBrief" },
  { token: "plain", text: ") {" },
];

export function CodeSnippet() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Engineering culture"
          title="Readable systems. Ship-ready defaults."
          description="We write typed, observable software — the kind your future team will thank you for."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass glow-border mx-auto max-w-3xl overflow-hidden rounded-3xl"
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="size-2.5 rounded-full bg-rose-400/80" />
            <span className="size-2.5 rounded-full bg-amber-300/80" />
            <span className="size-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-3 text-xs text-zinc-500">delivery.ts</span>
          </div>
          <pre className="overflow-x-auto p-6 text-sm leading-7">
            <code>
              <div>
                <span className="text-fuchsia-300">export async function</span>
                <span className="text-sky-300"> launchProduct</span>
                <span className="text-zinc-300">(</span>
                <span className="text-amber-200">brief</span>
                <span className="text-zinc-400">: </span>
                <span className="text-cyan-300">ProductBrief</span>
                <span className="text-zinc-300">) {"{"}</span>
              </div>
              <div>
                <span className="text-fuchsia-300">{"  "}const</span>
                <span className="text-zinc-200"> plan = </span>
                <span className="text-sky-300">await</span>
                <span className="text-zinc-200"> discover(brief)</span>
              </div>
              <div>
                <span className="text-fuchsia-300">{"  "}const</span>
                <span className="text-zinc-200"> design = </span>
                <span className="text-sky-300">await</span>
                <span className="text-zinc-200"> craftUI(plan)</span>
              </div>
              <div>
                <span className="text-fuchsia-300">{"  "}const</span>
                <span className="text-zinc-200"> product = </span>
                <span className="text-sky-300">await</span>
                <span className="text-zinc-200"> build(design, {"{"}</span>
              </div>
              <div>
                <span className="text-zinc-200">{"    "}stack: </span>
                <span className="text-emerald-300">&quot;next-ai-cloud&quot;</span>
                <span className="text-zinc-400">,</span>
              </div>
              <div>
                <span className="text-zinc-200">{"    "}quality: </span>
                <span className="text-emerald-300">&quot;obsessive&quot;</span>
              </div>
              <div>
                <span className="text-zinc-300">{"  "}{"}"})</span>
              </div>
              <div>
                <span className="text-fuchsia-300">{"  "}return</span>
                <span className="text-zinc-200"> ship(product)</span>
              </div>
              <div>
                <span className="text-zinc-300">{"}"}</span>
              </div>
            </code>
          </pre>
          <span className="sr-only">{lines.map((l) => l.text).join("")}</span>
        </motion.div>
      </div>
    </section>
  );
}
