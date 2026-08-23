"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricingPlans } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="relative scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Transparent packages. Senior talent."
          description="Fixed-scope starting points with room to expand. Every plan includes direct access to the builders."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className={cn(
                "glass relative overflow-hidden rounded-[28px] p-7",
                plan.highlighted && "glow-border scale-[1.02] shadow-[0_0_60px_rgba(124,58,237,0.2)]",
              )}
            >
              {plan.highlighted ? (
                <span className="absolute right-5 top-5 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Recommended
                </span>
              ) : null}

              <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-6 flex items-end gap-2">
                <span className="text-4xl font-semibold text-white">{plan.price}</span>
                <span className="pb-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {plan.period}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                    <span className="mt-0.5 inline-flex size-5 items-center justify-center rounded-full bg-violet-500/20 text-cyan-300">
                      <Check className="size-3" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className="mt-8 w-full"
                variant={plan.highlighted ? "default" : "secondary"}
                asChild
              >
                <a href="#contact">{plan.cta}</a>
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
