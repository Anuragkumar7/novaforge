import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function DemosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-zinc-900 [cursor:auto]">
      <div className="sticky top-0 z-[60] flex items-center justify-between gap-4 border-b border-black/10 bg-[#0b0b0f]/95 px-4 py-2.5 text-xs text-zinc-200 backdrop-blur md:px-6">
        <p>
          <span className="font-semibold text-white">NovaForge Demo</span>
          <span className="mx-2 text-zinc-500">·</span>
          Sample website for client presentation
        </p>
        <div className="flex items-center gap-3">
          <Link href="/demos" className="hover:text-white">
            All demos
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
