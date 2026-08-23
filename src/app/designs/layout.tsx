import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Figma Design Concepts",
  description: "Figma-only design concepts from NovaForge — frames for client review, not coded products.",
  robots: { index: false, follow: false },
};

export default function DesignsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#111113] text-zinc-100 [cursor:auto]">
      <div className="sticky top-0 z-[60] flex items-center justify-between gap-4 border-b border-white/10 bg-[#111113]/95 px-4 py-2.5 text-xs text-zinc-300 backdrop-blur md:px-6">
        <p>
          <span className="font-semibold text-amber-200">Figma concepts</span>
          <span className="mx-2 text-zinc-600">·</span>
          Design-only · not developed as websites
        </p>
        <div className="flex items-center gap-3">
          <Link href="/demos" className="hover:text-white">
            Live demos
          </Link>
          <Link
            href="/#projects"
            className="rounded-full bg-violet-600 px-3 py-1 font-medium text-white hover:bg-violet-500"
          >
            Back to studio
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}
