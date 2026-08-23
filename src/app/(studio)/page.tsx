import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Clients } from "@/components/sections/clients";
import { Services } from "@/components/sections/services";
import { About } from "@/components/sections/about";
import { TechStack } from "@/components/sections/tech-stack";
import { Projects } from "@/components/sections/projects";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { Pricing } from "@/components/sections/pricing";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { HiringBanner } from "@/components/sections/hiring-banner";
import { CodeSnippet } from "@/components/sections/code-snippet";
import { GithubGraph } from "@/components/sections/github-graph";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Clients />
      <Services />
      <About />
      <TechStack />
      <Projects />
      <CodeSnippet />
      <Process />
      <Testimonials />
      <Pricing />
      <GithubGraph />
      <FAQ />
      <HiringBanner />
      <Contact />
    </>
  );
}
