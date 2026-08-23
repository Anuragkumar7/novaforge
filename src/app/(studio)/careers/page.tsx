import type { Metadata } from "next";
import { careers } from "@/lib/data";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join NovaForge — a senior-only product studio building software that feels inevitable.",
};

export default function CareersPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-32">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">Careers</p>
      <h1 className="mt-3 text-4xl font-semibold text-white md:text-5xl">
        <span className="gradient-text">Build with obsessive craft</span>
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Remote-first, senior-heavy, low-ego. We hire people who care about the last 10% — motion,
        accessibility, observability, and the words on the button.
      </p>

      <div className="mt-12 space-y-4">
        {careers.map((role) => (
          <article key={role.title} className="glass glow-border rounded-3xl p-6 md:flex md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">{role.title}</h2>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-400">{role.type}</p>
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">{role.description}</p>
            </div>
            <Button className="mt-5 md:mt-0" asChild>
              <a href={`mailto:${SITE.email}?subject=Application — ${role.title}`}>Apply</a>
            </Button>
          </article>
        ))}
      </div>
    </div>
  );
}
