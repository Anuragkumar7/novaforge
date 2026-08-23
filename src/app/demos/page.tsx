import Link from "next/link";
import type { Metadata } from "next";
import { liveDemos, figmaConcepts } from "@/lib/samples";

export const metadata: Metadata = {
  title: "Client Sample Work",
  description: "Live demo websites and Figma-only design concepts from NovaForge.",
};

export default function DemosIndexPage() {
  return (
    <div className="bg-[#070708] text-zinc-100">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-violet-300">
          Client samples
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-white md:text-5xl">
          Live websites + Figma concepts ready to present
        </h1>
        <p className="mt-4 max-w-2xl text-zinc-400">
          Three fully built demo sites you can click through with clients, plus three design-only
          concepts prepared as Figma-style frames (not coded products).
        </p>

        <section className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
            Live demo websites
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {liveDemos.map((demo) => (
              <Link
                key={demo.slug}
                href={demo.href}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/40 hover:bg-white/[0.05]"
              >
                <span
                  className={`inline-flex rounded-full bg-gradient-to-r ${demo.accent} px-3 py-1 text-[11px] font-semibold text-black`}
                >
                  {demo.status}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white group-hover:text-violet-200">
                  {demo.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  {demo.category}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{demo.description}</p>
                <span className="mt-5 inline-flex text-sm text-cyan-300">Open demo →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
            Figma-only design concepts
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {figmaConcepts.map((concept) => (
              <Link
                key={concept.slug}
                href={`/designs#${concept.slug}`}
                className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-6 transition hover:border-amber-300/40"
              >
                <span className="inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
                  {concept.deliverable}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white">{concept.title}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  {concept.category}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{concept.description}</p>
                <span className="mt-5 inline-flex text-sm text-amber-200">View frames →</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
