"use client";

import { processSteps } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { GsapReveal } from "@/components/sections/gsap-reveal";

export function Process() {
  return (
    <section id="process" className="relative scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Process"
          title="A clear path from idea to launch"
          description="Transparent milestones, weekly demos, and decision logs — so stakeholders always know what ships next."
        />

        <GsapReveal className="relative grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              data-gsap
              className="glass relative overflow-hidden rounded-3xl p-6"
            >
              <span className="text-shimmer text-4xl font-semibold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
              <div className="pointer-events-none absolute -bottom-10 -right-10 size-28 rounded-full bg-cyan-400/10 blur-2xl" />
            </div>
          ))}
        </GsapReveal>
      </div>
    </section>
  );
}
