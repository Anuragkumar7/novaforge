"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    if (href.startsWith("/")) router.push(href);
    else window.location.hash = href.replace("#", "");
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center bg-black/70 px-4 pt-[15vh] backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-xl overflow-hidden rounded-3xl border border-white/10"
          >
            <Command label="Command Menu" className="text-sm text-zinc-200">
              <Command.Input
                placeholder="Jump to a section, open blog, careers..."
                className="w-full border-b border-white/10 bg-transparent px-5 py-4 text-sm outline-none placeholder:text-zinc-500"
              />
              <Command.List className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="px-3 py-6 text-center text-zinc-500">
                  No results found.
                </Command.Empty>
                <Command.Group heading="Navigate" className="px-2 py-2 text-xs text-zinc-500">
                  {NAV_LINKS.map((link) => (
                    <Command.Item
                      key={link.href}
                      value={link.label}
                      onSelect={() => go(link.href)}
                      className="cursor-pointer rounded-xl px-3 py-2.5 text-sm text-zinc-200 aria-selected:bg-white/10"
                    >
                      {link.label}
                    </Command.Item>
                  ))}
                </Command.Group>
                <Command.Group heading="Pages" className="px-2 py-2 text-xs text-zinc-500">
                  <Command.Item
                    value="Live demos samples"
                    onSelect={() => go("/demos")}
                    className="cursor-pointer rounded-xl px-3 py-2.5 text-sm text-zinc-200 aria-selected:bg-white/10"
                  >
                    Live demos
                  </Command.Item>
                  <Command.Item
                    value="Figma design concepts"
                    onSelect={() => go("/designs")}
                    className="cursor-pointer rounded-xl px-3 py-2.5 text-sm text-zinc-200 aria-selected:bg-white/10"
                  >
                    Figma concepts
                  </Command.Item>
                  <Command.Item
                    value="Blog"
                    onSelect={() => go("/blog")}
                    className="cursor-pointer rounded-xl px-3 py-2.5 text-sm text-zinc-200 aria-selected:bg-white/10"
                  >
                    Blog
                  </Command.Item>
                  <Command.Item
                    value="Careers"
                    onSelect={() => go("/careers")}
                    className="cursor-pointer rounded-xl px-3 py-2.5 text-sm text-zinc-200 aria-selected:bg-white/10"
                  >
                    Careers
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
