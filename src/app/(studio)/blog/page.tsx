import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on product craft, AI engineering, and shipping software that lasts.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pb-24 pt-32">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/80">Blog</p>
      <h1 className="mt-3 text-4xl font-semibold text-white md:text-5xl">
        <span className="gradient-text">Field notes from the studio</span>
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Practical writing on design systems, AI productization, and the boring excellence that makes
        launches feel calm.
      </p>

      <div className="mt-12 space-y-4">
        {blogPosts.map((post) => (
          <article key={post.slug} className="glass rounded-3xl p-6 transition hover:bg-white/[0.04]">
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-white">{post.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
            <Link
              href={`#${post.slug}`}
              className="mt-4 inline-flex text-sm text-cyan-300 hover:text-cyan-200"
            >
              Read article →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
