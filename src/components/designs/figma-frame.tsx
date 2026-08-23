import { figmaConcepts } from "@/lib/samples";

type Concept = (typeof figmaConcepts)[number];

function DesktopFrame({
  title,
  children,
  chrome = "dark",
}: {
  title: string;
  children: React.ReactNode;
  chrome?: "dark" | "light";
}) {
  const dark = chrome === "dark";
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1e] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-rose-400/90" />
        <span className="size-2.5 rounded-full bg-amber-300/90" />
        <span className="size-2.5 rounded-full bg-emerald-400/90" />
        <span className="ml-2 text-[11px] text-zinc-500">{title}</span>
      </div>
      <div className={dark ? "bg-[#0c0c0e]" : "bg-[#f7f4ef]"}>{children}</div>
    </div>
  );
}

function MobileFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="mx-auto w-[220px] overflow-hidden rounded-[28px] border border-white/15 bg-black shadow-2xl">
      <div className="flex justify-center py-2">
        <span className="h-1.5 w-16 rounded-full bg-white/20" />
      </div>
      <div className="min-h-[400px]">{children}</div>
      <p className="border-t border-white/10 py-2 text-center text-[10px] text-zinc-500">{label}</p>
    </div>
  );
}

function StrideFrames() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
      <DesktopFrame title="Stride Athletics — Home">
        <div className="relative min-h-[360px] bg-[linear-gradient(135deg,#0A0A0A_0%,#1a1a1a_60%,#111_100%)] p-8 text-white">
          <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_30%_40%,rgba(200,241,53,0.35),transparent_55%)]" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C8F135]">
            Train with intent
          </p>
          <h3 className="relative mt-4 max-w-sm text-4xl font-semibold leading-none">
            Stronger in 90 days. No fluff.
          </h3>
          <p className="relative mt-4 max-w-xs text-sm text-zinc-400">
            Membership, classes, and coaches in one high-contrast fitness system.
          </p>
          <div className="relative mt-8 flex gap-3">
            <span className="rounded-full bg-[#C8F135] px-4 py-2 text-xs font-bold text-black">
              Start trial
            </span>
            <span className="rounded-full border border-white/20 px-4 py-2 text-xs">View classes</span>
          </div>
          <div className="relative mt-10 grid grid-cols-3 gap-3">
            {["HIIT", "Strength", "Mobility"].map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-xs">
                {item}
              </div>
            ))}
          </div>
        </div>
      </DesktopFrame>
      <MobileFrame label="Mobile · Home">
        <div className="bg-[#0A0A0A] p-4 text-white">
          <p className="text-[10px] text-[#C8F135]">STRIDE</p>
          <h4 className="mt-3 text-2xl font-semibold leading-tight">Earn the sweat.</h4>
          <div className="mt-5 space-y-2">
            {["05:30 AM Burn", "Strength Lab", "Recovery Flow"].map((c) => (
              <div key={c} className="rounded-xl bg-[#1a1a1a] px-3 py-3 text-xs">
                {c}
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-[#C8F135] px-3 py-3 text-center text-xs font-bold text-black">
            Book class
          </div>
        </div>
      </MobileFrame>
    </div>
  );
}

function HavenFrames() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
      <DesktopFrame title="Haven Estates — Listing" chrome="light">
        <div className="min-h-[360px] bg-[#FAF7F2] p-8 text-[#1C1917]">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-gradient-to-br from-[#44403C] to-[#1C1917] p-6 text-[#FAF7F2]">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#D6B88F]">Vasant Vihar</p>
              <h3 className="mt-3 text-3xl font-semibold leading-none">Residence 04</h3>
              <p className="mt-4 text-sm text-[#E7E5E4]/80">
                4 BHK · private courtyard · quiet luxury for families who value space.
              </p>
              <p className="mt-6 text-2xl text-[#D6B88F]">₹8.4 Cr</p>
            </div>
            <div className="space-y-3">
              {["Sunlit living room", "Chef kitchen", "Staff quarters"].map((item) => (
                <div key={item} className="rounded-xl border border-[#D6B88F]/40 bg-white px-4 py-4 text-sm">
                  {item}
                </div>
              ))}
              <div className="rounded-xl bg-[#1C1917] px-4 py-3 text-center text-xs font-semibold text-[#D6B88F]">
                Request private tour
              </div>
            </div>
          </div>
        </div>
      </DesktopFrame>
      <MobileFrame label="Mobile · Inquiry">
        <div className="bg-[#FAF7F2] p-4 text-[#1C1917]">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A29E]">Haven</p>
          <h4 className="mt-3 text-xl font-semibold">Plan a visit</h4>
          <div className="mt-4 space-y-2">
            {["Name", "Phone", "Preferred date"].map((f) => (
              <div key={f} className="rounded-lg border border-[#D6B88F]/50 bg-white px-3 py-2.5 text-xs text-[#78716C]">
                {f}
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg bg-[#1C1917] px-3 py-2.5 text-center text-xs text-[#D6B88F]">
            Send inquiry
          </div>
        </div>
      </MobileFrame>
    </div>
  );
}

function ScholarlyFrames() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
      <DesktopFrame title="Scholarly — Course catalog">
        <div className="min-h-[360px] bg-[#EEF2FF] p-8 text-[#111827]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-indigo-500">
                Learn in public
              </p>
              <h3 className="mt-3 text-3xl font-semibold">Courses that respect your time</h3>
            </div>
            <span className="rounded-full bg-indigo-500 px-4 py-2 text-xs font-semibold text-white">
              Browse all
            </span>
          </div>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {[
              ["Product Design Foundations", "6 weeks"],
              ["TypeScript for Shipping", "4 weeks"],
              ["AI Prototyping Studio", "3 weeks"],
            ].map(([title, time]) => (
              <div key={title} className="rounded-2xl bg-white p-4 shadow-sm">
                <div className="mb-4 h-20 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400" />
                <p className="text-sm font-semibold">{title}</p>
                <p className="mt-1 text-xs text-slate-500">{time}</p>
              </div>
            ))}
          </div>
        </div>
      </DesktopFrame>
      <MobileFrame label="Mobile · Dashboard">
        <div className="bg-[#111827] p-4 text-white">
          <p className="text-[10px] text-cyan-300">Good evening, Ananya</p>
          <h4 className="mt-2 text-xl font-semibold">Continue learning</h4>
          <div className="mt-4 rounded-xl bg-white/5 p-3">
            <p className="text-xs text-zinc-400">TypeScript for Shipping</p>
            <div className="mt-3 h-2 rounded-full bg-white/10">
              <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300" />
            </div>
            <p className="mt-2 text-[10px] text-zinc-500">Lesson 8 of 12</p>
          </div>
          <div className="mt-3 rounded-xl bg-indigo-500 px-3 py-2.5 text-center text-xs font-semibold">
            Resume course
          </div>
        </div>
      </MobileFrame>
    </div>
  );
}

const frameMap = {
  stride: StrideFrames,
  haven: HavenFrames,
  scholarly: ScholarlyFrames,
} as const;

export function FigmaConceptSection({ concept }: { concept: Concept }) {
  const Frames = frameMap[concept.slug];

  return (
    <section id={concept.slug} className="scroll-mt-24 border-b border-white/10 py-16">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
            {concept.deliverable}
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">{concept.title}</h2>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-500">{concept.category}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">{concept.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {concept.palette.map((color) => (
            <div key={color} className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5">
              <span className="size-3 rounded-full" style={{ backgroundColor: color }} />
              <span className="font-mono text-[10px] text-zinc-400">{color}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {concept.frames.map((frame) => (
          <span
            key={frame}
            className="rounded-full bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-zinc-400"
          >
            {frame}
          </span>
        ))}
      </div>

      <Frames />

      <p className="mt-6 text-xs text-zinc-500">
        Presentation frames for client review. Recreate or extend these in Figma as the source of
        truth before development.
      </p>
    </section>
  );
}
