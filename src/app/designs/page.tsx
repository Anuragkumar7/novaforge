import { figmaConcepts } from "@/lib/samples";
import { FigmaConceptSection } from "@/components/designs/figma-frame";

export default function DesignsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/80">
        Design-only package
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-5xl">
        3 Figma concepts for clients who want visuals before code
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base">
        These are <strong className="font-medium text-zinc-200">not developed websites</strong>.
        They are high-fidelity frame presentations you can walk through in meetings, then rebuild
        or refine inside Figma as the master file before engineering starts.
      </p>

      <div className="mt-8 grid gap-3 rounded-3xl border border-amber-300/20 bg-amber-300/[0.06] p-5 text-sm text-amber-50/90 md:grid-cols-3">
        <p>
          <span className="font-semibold text-amber-200">Stride Athletics</span> — fitness brand
        </p>
        <p>
          <span className="font-semibold text-amber-200">Haven Estates</span> — luxury real estate
        </p>
        <p>
          <span className="font-semibold text-amber-200">Scholarly</span> — edtech platform
        </p>
      </div>

      {figmaConcepts.map((concept) => (
        <FigmaConceptSection key={concept.slug} concept={concept} />
      ))}
    </div>
  );
}
