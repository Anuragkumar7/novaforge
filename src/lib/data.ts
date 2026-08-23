import {
  Bot,
  Cloud,
  Code2,
  LayoutDashboard,
  Smartphone,
  Sparkles,
  Workflow,
  Palette,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
};

export const services: Service[] = [
  {
    title: "Web Development",
    description:
      "Blazing-fast Next.js platforms with pixel-perfect UI, SEO foundations, and conversion-focused architecture.",
    icon: Code2,
    accent: "from-violet-500 to-indigo-500",
  },
  {
    title: "Mobile Apps",
    description:
      "Native-feeling iOS and Android experiences with shared codebases, offline sync, and buttery animations.",
    icon: Smartphone,
    accent: "from-blue-500 to-cyan-400",
  },
  {
    title: "AI Solutions",
    description:
      "Production LLM features — copilots, retrieval pipelines, and intelligent automation wired into your product.",
    icon: Bot,
    accent: "from-fuchsia-500 to-violet-500",
  },
  {
    title: "Automation",
    description:
      "Eliminate busywork with event-driven workflows, integrations, and ops tooling your team can trust.",
    icon: Workflow,
    accent: "from-cyan-400 to-emerald-400",
  },
  {
    title: "Cloud Solutions",
    description:
      "Secure, scalable infrastructure on AWS, Azure, and GCP with CI/CD, observability, and cost control.",
    icon: Cloud,
    accent: "from-indigo-500 to-blue-500",
  },
  {
    title: "API Development",
    description:
      "Type-safe REST and GraphQL APIs designed for reliability, versioning, and developer happiness.",
    icon: Sparkles,
    accent: "from-violet-400 to-cyan-400",
  },
  {
    title: "Dashboard Development",
    description:
      "Real-time analytics, admin systems, and operational consoles that make complex data feel effortless.",
    icon: LayoutDashboard,
    accent: "from-blue-400 to-violet-500",
  },
  {
    title: "UI/UX Design",
    description:
      "Research-backed product design systems — from wireframes to motion specs that engineers love shipping.",
    icon: Palette,
    accent: "from-cyan-500 to-blue-600",
  },
];

export const stats = [
  { value: 100, suffix: "+", label: "Projects Shipped" },
  { value: 50, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Client Retention" },
];

export const timeline = [
  {
    year: "2021",
    title: "NovaForge Founded",
    description:
      "Started as a two-person studio obsessed with craft, shipping the first SaaS MVP for a fintech seed round.",
  },
  {
    year: "2022",
    title: "Product Studio Model",
    description:
      "Expanded into a full product team — design, engineering, and cloud — delivering launch-ready platforms.",
  },
  {
    year: "2023",
    title: "AI Practice Launch",
    description:
      "Built our AI delivery practice after shipping copilots that cut support costs by 40% for two clients.",
  },
  {
    year: "2024",
    title: "Global Delivery",
    description:
      "Scaled a remote-first team across three time zones while keeping a boutique, senior-only bench.",
  },
  {
    year: "2025",
    title: "Platform Partnerships",
    description:
      "Became preferred implementation partners for high-growth startups building category-defining products.",
  },
  {
    year: "2026",
    title: "What Comes Next",
    description:
      "Investing deeper in design systems, agentic workflows, and products that feel inevitable to use.",
  },
];

export const values = [
  {
    title: "Mission",
    description:
      "Help ambitious teams ship software that feels inevitable — fast, beautiful, and built to scale.",
  },
  {
    title: "Vision",
    description:
      "Become the product studio founders trust when the interface, the architecture, and the timeline all matter.",
  },
  {
    title: "Values",
    description:
      "Clarity over noise. Craft over shortcuts. Outcomes over vanity metrics. Partnership over vendor theater.",
  },
];

export const achievements = [
  "Awwwards Honorable Mention — Aurora Commerce",
  "Product Hunt #3 Product of the Day — PulseOps",
  "Average Lighthouse performance score: 97",
  "Zero critical production incidents in 18 months",
];

export const techStack = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Node", category: "Backend" },
  { name: "Express", category: "Backend" },
  { name: "NestJS", category: "Backend" },
  { name: "MongoDB", category: "Data" },
  { name: "PostgreSQL", category: "Data" },
  { name: "Redis", category: "Data" },
  { name: "Prisma", category: "Data" },
  { name: "GraphQL", category: "API" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "Azure", category: "Cloud" },
  { name: "Firebase", category: "Cloud" },
  { name: "Supabase", category: "Cloud" },
  { name: "Python", category: "Language" },
  { name: "FastAPI", category: "Backend" },
  { name: "OpenAI", category: "AI" },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
  category: string;
};

export const projects: Project[] = [
  {
    id: "spice-ember",
    title: "Spice & Ember",
    description:
      "Restaurant website for a New Delhi dining brand — menu, ambience story, and table reservations.",
    longDescription:
      "A live client-sample restaurant site with a full-bleed hero, signature menu, and booking form. Use this in pitches to show how we launch hospitality brands quickly with strong visual identity.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    tech: ["Next.js", "Tailwind", "TypeScript"],
    liveUrl: "/demos/spice-ember",
    githubUrl: "/demos",
    featured: true,
    category: "Restaurant",
  },
  {
    id: "aarogya-care",
    title: "Aarogya Care",
    description:
      "Clinic website with doctor profiles, services grid, and a calm appointment booking flow.",
    longDescription:
      "A live healthcare demo tailored for Indian clinics — clear services, trust signals, and a one-minute booking form you can walk through with medical clients.",
    image:
      "https://images.unsplash.com/photo-1631217868264-e5b90bb9e57b?auto=format&fit=crop&w=1600&q=80",
    tech: ["Next.js", "Tailwind", "TypeScript"],
    liveUrl: "/demos/aarogya",
    githubUrl: "/demos",
    featured: true,
    category: "Healthcare",
  },
  {
    id: "nexledger",
    title: "NexLedger",
    description:
      "Fintech SaaS landing with product mock UI, feature grid, and ₹4k–₹8k pricing tiers.",
    longDescription:
      "A conversion-focused SaaS sample for SME finance tools — dashboard preview, feature storytelling, and pricing cards ready for product demos.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    liveUrl: "/demos/nexledger",
    githubUrl: "/demos",
    featured: true,
    category: "SaaS",
  },
  {
    id: "nexus-agents",
    title: "Nexus Agents",
    description:
      "Multi-agent research workspace with tool calling, memory, and audit trails.",
    longDescription:
      "An enterprise-ready agent platform for knowledge teams. We engineered retrieval pipelines, sandboxed tool execution, and a beautiful canvas UI for composing agent workflows.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80",
    tech: ["Python", "FastAPI", "OpenAI", "Redis", "React"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    category: "AI",
  },
  {
    id: "vaultpay",
    title: "VaultPay Ledger",
    description:
      "Embedded finance dashboard with reconciliation automation and role-based access.",
    longDescription:
      "VaultPay needed a finance control plane their customers could white-label. We delivered multi-tenant auth, immutable ledger views, and export pipelines trusted by fintech compliance teams.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Azure"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    category: "Fintech",
  },
  {
    id: "signalboard",
    title: "SignalBoard",
    description:
      "Marketing analytics suite with narrative insights and one-click campaign exports.",
    longDescription:
      "SignalBoard turns noisy campaign data into executive-ready stories. Interactive charts, anomaly detection, and scheduled briefs keep growth teams aligned without spreadsheet archaeology.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    tech: ["React", "GraphQL", "Supabase", "Docker"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    category: "Analytics",
  },
];

export const processSteps = [
  {
    title: "Discovery",
    description:
      "Workshops, stakeholder interviews, and technical audits to define the real problem and success metrics.",
  },
  {
    title: "Planning",
    description:
      "Roadmaps, architecture decisions, and sprint plans with clear scope boundaries and risk buffers.",
  },
  {
    title: "Design",
    description:
      "Product flows, visual systems, and interactive prototypes validated with users before we write production code.",
  },
  {
    title: "Development",
    description:
      "Senior engineers ship in tight loops — typed APIs, accessible UI, and CI that keeps quality non-negotiable.",
  },
  {
    title: "Testing",
    description:
      "Automated coverage, performance budgets, and UAT sessions so launch day feels boring in the best way.",
  },
  {
    title: "Deployment",
    description:
      "Blue/green releases, observability hooks, and runbooks so your team owns the system on day one.",
  },
  {
    title: "Support",
    description:
      "Post-launch iteration, SLAs, and product advising so momentum never stalls after go-live.",
  },
];

export const testimonials = [
  {
    quote:
      "NovaForge didn't just deliver a product — they raised our entire bar for craft. Our launch week felt calm because the foundations were that solid.",
    name: "Amelia Chen",
    role: "CEO",
    company: "Aurora Commerce",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "The AI workspace they built replaced three internal tools. Our research team now ships insights in hours instead of weeks.",
    name: "Jordan Blake",
    role: "Head of Product",
    company: "Nexus Labs",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Rare combination of design taste and systems thinking. Communication was crisp, demos were weekly, and quality never slipped.",
    name: "Priya Nair",
    role: "CTO",
    company: "Lumen Health",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "We came for a dashboard and left with a platform strategy. NovaForge is the partner you want in the room when stakes are high.",
    name: "Marcus Hale",
    role: "Founder",
    company: "VaultPay",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
  },
];

export const pricingPlans = [
  {
    name: "Startup",
    price: "₹4,000",
    period: "starting",
    description: "Ideal for founders validating an MVP with a polished, investor-ready experience.",
    features: [
      "Discovery workshop",
      "Up to 4 weeks of build",
      "Design system starter",
      "Core web application",
      "CI/CD + staging",
      "2 weeks post-launch support",
    ],
    cta: "Start Building",
    highlighted: false,
  },
  {
    name: "Business",
    price: "₹8,000",
    period: "starting",
    description: "For teams shipping a production product with integrations, dashboards, and scale in mind.",
    features: [
      "Everything in Startup",
      "Dedicated product pod",
      "Custom integrations",
      "Admin / analytics dashboard",
      "Performance & accessibility QA",
      "8 weeks delivery window",
      "Priority support",
    ],
    cta: "Book Strategy Call",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "engagement",
    description: "Complex platforms, AI systems, and multi-team delivery with SLAs and security reviews.",
    features: [
      "Everything in Business",
      "Security & compliance review",
      "Architecture advisory",
      "Multi-team coordination",
      "Dedicated Slack channel",
      "Roadmap ownership",
      "Custom SLA",
    ],
    cta: "Talk to Sales",
    highlighted: false,
  },
];

export const faqs = [
  {
    question: "How quickly can we start?",
    answer:
      "Most engagements begin within 1–2 weeks of the discovery call. For urgent launches we can often assemble a pod within days.",
  },
  {
    question: "Do you work with early-stage startups?",
    answer:
      "Yes. Our Startup plan is built for founders who need a sharp MVP without sacrificing product quality or technical debt hygiene.",
  },
  {
    question: "What does your typical engagement look like?",
    answer:
      "Discovery → proposal → kickoff → weekly demos → staged launch. You get a single point of contact plus direct access to the builders.",
  },
  {
    question: "Can you take over an existing codebase?",
    answer:
      "Absolutely. We begin with an architecture audit, stabilize critical paths, then ship improvements in prioritized sprints.",
  },
  {
    question: "How do you handle IP and confidentiality?",
    answer:
      "All work product is assigned to you. We sign NDAs as needed and follow least-privilege access across tools and repositories.",
  },
  {
    question: "Do you offer ongoing retainers?",
    answer:
      "Yes — product retainers for iteration, growth experiments, and platform reliability after the initial launch.",
  },
];

export const clientLogos = [
  "Aurora",
  "Nexus",
  "Lumen",
  "VaultPay",
  "PulseOps",
  "Signal",
  "Orbit",
  "Helix",
];

export const marqueeItems = [
  "Product Design",
  "Next.js Engineering",
  "AI Systems",
  "Cloud Architecture",
  "Design Systems",
  "Mobile Experiences",
  "Growth Platforms",
  "Developer Tools",
];

export const blogPosts = [
  {
    slug: "shipping-ai-features-that-users-trust",
    title: "Shipping AI Features That Users Actually Trust",
    excerpt:
      "Patterns for evaluation harnesses, fallback UX, and auditability when LLM features leave the demo stage.",
    date: "Mar 12, 2026",
    readTime: "8 min",
  },
  {
    slug: "design-systems-for-velocity",
    title: "Design Systems That Increase Velocity",
    excerpt:
      "How to build a component language that designers and engineers both love — without drowning in tokens.",
    date: "Feb 28, 2026",
    readTime: "6 min",
  },
  {
    slug: "mvp-architecture-checklist",
    title: "The MVP Architecture Checklist We Use",
    excerpt:
      "The boring decisions that keep early products flexible: auth, data, observability, and deploy strategy.",
    date: "Jan 19, 2026",
    readTime: "7 min",
  },
];

export const careers = [
  {
    title: "Senior Product Designer",
    type: "Remote · Full-time",
    description: "Own end-to-end product design for client platforms and our internal design system.",
  },
  {
    title: "Staff Frontend Engineer",
    type: "Remote · Full-time",
    description: "Lead Next.js architecture, motion systems, and performance budgets across engagements.",
  },
  {
    title: "AI Engineer",
    type: "Remote · Contract-to-hire",
    description: "Build retrieval pipelines, agent tooling, and evaluation frameworks for production AI.",
  },
];
