"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HiringBanner() {
  return (
    <section className="relative py-10">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glow-border glass relative overflow-hidden rounded-[28px] px-6 py-8 md:flex md:items-center md:justify-between md:px-10"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">
              We&apos;re hiring
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white md:text-3xl">
              Join a senior-only product studio
            </h3>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Designers, engineers, and AI builders who care about craft — remote-first, high trust,
              zero busywork.
            </p>
          </div>
          <Button className="mt-6 md:mt-0" asChild>
            <Link href="/careers">
              View open roles
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
          <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-violet-500/20 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
