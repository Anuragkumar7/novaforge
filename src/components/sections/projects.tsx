"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { IconGithub } from "@/components/ui/social-icons";

function TiltCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -8 }}
      onMouseMove={(e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y - rect.height / 2) / rect.height) * -8;
        const rotateY = ((x - rect.width / 2) / rect.width) * 8;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
      }}
      data-cursor="hover"
      className="glass glow-border group relative overflow-hidden rounded-3xl transition-transform duration-300 will-change-transform"
    >
      {project.featured ? (
        <span className="absolute left-4 top-4 z-10 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
          Featured
        </span>
      ) : null}

      <button type="button" onClick={() => onOpen(project)} className="block w-full text-left">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />
        </div>
        <div className="space-y-3 p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <Badge>{project.category}</Badge>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((tech) => (
              <Badge key={tech} className="bg-violet-500/10 text-violet-200">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </button>

      <div className="flex gap-2 px-5 pb-5">
        <Button size="sm" variant="secondary" asChild>
          <a
            href={project.liveUrl}
            target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
            rel={project.liveUrl.startsWith("http") ? "noreferrer" : undefined}
          >
            <ExternalLink className="size-3.5" />
            Live Demo
          </a>
        </Button>
        <Button size="sm" variant="outline" asChild>
          <a
            href={project.githubUrl}
            target={project.githubUrl.startsWith("http") ? "_blank" : undefined}
            rel={project.githubUrl.startsWith("http") ? "noreferrer" : undefined}
          >
            <IconGithub className="size-3.5" />
            {project.githubUrl.startsWith("http") ? "GitHub" : "Samples"}
          </a>
        </Button>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work that ships and scales"
          description="A sample of platforms we've designed, engineered, and launched with founders and product orgs."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <TiltCard key={project.id} project={project} onOpen={setActive} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className={cn("glass relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl")}
            >
              <button
                type="button"
                aria-label="Close project"
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-black/50 text-white"
              >
                <X className="size-4" />
              </button>
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  className="object-cover"
                  sizes="800px"
                />
              </div>
              <div className="space-y-4 p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-semibold text-white">{active.title}</h3>
                  <Badge>{active.category}</Badge>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  {active.longDescription}
                </p>
                <div className="flex flex-wrap gap-2">
                  {active.tech.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button asChild>
                    <a
                      href={active.liveUrl}
                      target={active.liveUrl.startsWith("http") ? "_blank" : undefined}
                      rel={active.liveUrl.startsWith("http") ? "noreferrer" : undefined}
                    >
                      <ExternalLink className="size-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button variant="secondary" asChild>
                    <a
                      href={active.githubUrl}
                      target={active.githubUrl.startsWith("http") ? "_blank" : undefined}
                      rel={active.githubUrl.startsWith("http") ? "noreferrer" : undefined}
                    >
                      <IconGithub className="size-4" />
                      {active.githubUrl.startsWith("http") ? "View Code" : "All Samples"}
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
