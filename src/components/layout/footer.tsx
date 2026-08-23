"use client";

import Link from "next/link";
import { SITE, NAV_LINKS } from "@/lib/constants";
import { services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  IconDribbble,
  IconGithub,
  IconLinkedin,
  IconTwitter,
} from "@/components/ui/social-icons";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-black/40">
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-gradient-to-b from-violet-600/10 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-400 text-sm font-bold text-white">
                N
              </span>
              <span className="text-2xl font-semibold text-white">{SITE.name}</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              A premium product studio crafting web platforms, AI systems, and cloud
              infrastructure that feel like the future.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: IconTwitter, href: SITE.social.twitter },
                { icon: IconGithub, href: SITE.social.github },
                { icon: IconLinkedin, href: SITE.social.linkedin },
                { icon: IconDribbble, href: SITE.social.dribbble },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-violet-400/40 hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-300 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/demos" className="text-sm text-zinc-300 transition hover:text-white">
                  Live demos
                </Link>
              </li>
              <li>
                <Link href="/designs" className="text-sm text-zinc-300 transition hover:text-white">
                  Figma concepts
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-zinc-300 transition hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-sm text-zinc-300 transition hover:text-white">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Services
            </h3>
            <ul className="space-y-2">
              {services.slice(0, 6).map((service) => (
                <li key={service.title} className="text-sm text-zinc-300">
                  {service.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Newsletter
            </h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Product craft, launch notes, and AI engineering — once a month.
            </p>
            <form
              className="flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <Input type="email" required placeholder="you@company.com" aria-label="Email" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. Built with obsessive craft.</p>
          <p>{SITE.location}</p>
        </div>
      </div>
    </footer>
  );
}
