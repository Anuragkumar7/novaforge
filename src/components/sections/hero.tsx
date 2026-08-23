"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SITE } from "@/lib/constants";
import { stats } from "@/lib/data";
import { AnimatedCounter } from "@/components/sections/animated-counter";

const HeroScene = dynamic(
  () => import("@/components/three/hero-scene").then((m) => m.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] items-center justify-center md:h-[520px]">
        <div className="size-40 animate-pulse rounded-full bg-gradient-to-br from-violet-600/40 to-cyan-400/30" />
      </div>
    ),
  },
);

const wordVariants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.15 + i * 0.06,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Hero() {
  const words = SITE.tagline.split(" ");

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-cyan-200"
          >
            <Sparkles className="size-3.5" />
            Premium product studio for ambitious teams
          </motion.div>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {words.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="mr-[0.28em] inline-block"
              >
                <span className={i > 4 ? "gradient-text" : undefined}>{word}</span>
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            NovaForge designs and engineers web platforms, mobile apps, and AI systems with
            the polish of a consumer brand and the rigor of a platform team.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#contact">
              <Button size="lg">
                Start Your Project
                <ArrowRight className="size-4" />
              </Button>
            </MagneticButton>
            <MagneticButton href="#projects">
              <Button size="lg" variant="secondary">
                View Our Work
              </Button>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.7 }}
            className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-4">
                <div className="text-2xl font-semibold text-white md:text-3xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/30 blur-3xl" />
          <div className="absolute left-[20%] top-[18%] size-40 rounded-full bg-cyan-400/20 blur-3xl" />
          <HeroScene />

          <motion.div
            className="glass absolute left-2 top-10 hidden rounded-2xl px-4 py-3 text-xs text-zinc-200 md:block"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            Edge-ready Next.js apps
          </motion.div>
          <motion.div
            className="glass absolute bottom-16 right-4 hidden rounded-2xl px-4 py-3 text-xs text-zinc-200 md:block"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            AI copilots in production
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
