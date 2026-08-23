import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NexLedger — Fintech SaaS Demo",
  description: "Sample SaaS product website by NovaForge for client presentations.",
};

const features = [
  {
    title: "Live cash position",
    copy: "See balances across banks and UPI settlements without spreadsheet archaeology.",
  },
  {
    title: "Invoice automation",
    copy: "Create, chase, and reconcile invoices with reminders that actually get paid.",
  },
  {
    title: "GST-ready exports",
    copy: "Clean monthly packs your CA will not complain about — every time.",
  },
  {
    title: "Role-based access",
    copy: "Founders, finance, and ops each see what they need. Nothing more.",
  },
];

export default function NexLedgerDemo() {
  return (
    <div className="bg-[#07110d] font-[family-name:var(--font-space-grotesk)] text-emerald-50">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.8)]" />
          <span className="text-lg font-semibold">NexLedger</span>
        </div>
        <nav className="hidden gap-6 text-sm text-emerald-100/70 md:flex">
          <a href="#product">Product</a>
          <a href="#pricing">Pricing</a>
          <a href="#cta">Get started</a>
        </nav>
        <a
          href="#cta"
          className="rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-[#042219]"
        >
          Start free trial
        </a>
      </header>

      <section className="relative overflow-hidden px-6 pb-20 pt-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.22),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(163,230,53,0.12),transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300/80">
            Finance OS for Indian SMEs
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Your money, finally in one clear view.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-emerald-100/70">
            NexLedger is a sample SaaS landing page — built to show how NovaForge presents product
            value, pricing, and conversion for B2B clients.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#cta"
              className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#042219]"
            >
              Try NexLedger free
            </a>
            <a
              href="#product"
              className="rounded-full border border-emerald-300/20 px-6 py-3 text-sm text-emerald-50"
            >
              See product
            </a>
          </div>

          <div className="mt-14 overflow-hidden rounded-[28px] border border-emerald-400/15 bg-[#0c1c16] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.45)] md:p-6">
            <div className="mb-4 flex items-center gap-2 text-xs text-emerald-200/60">
              <span className="size-2 rounded-full bg-rose-400" />
              <span className="size-2 rounded-full bg-amber-300" />
              <span className="size-2 rounded-full bg-emerald-400" />
              <span className="ml-2">nexledger.app / dashboard</span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["₹18.4L", "Cash available"],
                ["₹2.1L", "Receivables due"],
                ["94%", "On-time collections"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-emerald-400/5 p-5">
                  <p className="text-3xl font-semibold text-white">{value}</p>
                  <p className="mt-1 text-sm text-emerald-100/60">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 grid h-40 grid-cols-12 items-end gap-2 rounded-2xl bg-black/20 p-4">
              {[40, 55, 38, 70, 62, 80, 58, 90, 72, 88, 76, 95].map((h, i) => (
                <div
                  key={i}
                  className="rounded-t-md bg-gradient-to-t from-emerald-700 to-lime-300"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="product" className="border-t border-emerald-400/10 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-semibold md:text-4xl">Built for operators, not accountants only</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-[28px] border border-emerald-400/10 bg-emerald-400/[0.04] p-6"
              >
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-emerald-100/65">{feature.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-semibold">Simple pricing for growing teams</h2>
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-2">
            <div className="rounded-[28px] border border-emerald-400/10 p-7">
              <p className="text-sm text-emerald-200/70">Starter</p>
              <p className="mt-2 text-4xl font-semibold">₹4,000<span className="text-base text-emerald-200/50">/mo</span></p>
              <ul className="mt-5 space-y-2 text-sm text-emerald-100/70">
                <li>· Up to 2 entities</li>
                <li>· Invoice + payouts</li>
                <li>· Email support</li>
              </ul>
            </div>
            <div className="rounded-[28px] border border-emerald-300/30 bg-emerald-400 text-[#042219] p-7">
              <p className="text-sm font-semibold">Growth</p>
              <p className="mt-2 text-4xl font-semibold">₹8,000<span className="text-base text-[#042219]/60">/mo</span></p>
              <ul className="mt-5 space-y-2 text-sm text-[#042219]/80">
                <li>· Unlimited entities</li>
                <li>· GST packs + roles</li>
                <li>· Priority onboarding</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="cta" className="px-6 pb-20">
        <div className="mx-auto max-w-6xl rounded-[32px] bg-gradient-to-r from-emerald-400 to-lime-300 px-8 py-12 text-[#042219] md:px-12">
          <h2 className="text-3xl font-semibold md:text-4xl">Ready for a walkthrough?</h2>
          <p className="mt-3 max-w-xl text-[#163226]">
            This is a demo CTA block — in a real engagement we wire it to Calendly, CRM, or WhatsApp.
          </p>
          <form className="mt-8 flex flex-col gap-3 md:flex-row">
            <input
              className="flex-1 rounded-2xl border-0 bg-white/80 px-4 py-3 text-sm outline-none"
              placeholder="Work email"
            />
            <button
              type="button"
              className="rounded-2xl bg-[#042219] px-6 py-3 text-sm font-semibold text-emerald-300"
            >
              Book product demo
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-emerald-400/10 px-6 py-8 text-center text-sm text-emerald-100/40">
        NexLedger demo · Built by NovaForge for client presentations
      </footer>
    </div>
  );
}
