"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="Capabilities built for launch velocity"
          description="From first prototype to multi-tenant platforms — a senior pod that owns design, engineering, and delivery end to end."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.05, duration: 0.55 }}
                whileHover={{ y: -8, scale: 1.02 }}
                data-cursor="hover"
                className="group glass glow-border relative overflow-hidden rounded-3xl p-6"
              >
                <div
                  className={cn(
                    "mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg",
                    service.accent,
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <div className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-violet-500/10 blur-2xl transition-opacity group-hover:opacity-100" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
