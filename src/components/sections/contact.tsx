"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";
import { IconGithub, IconLinkedin, IconTwitter } from "@/components/ui/social-icons";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  company: z.string().optional(),
  budget: z.string().min(1, "Select a budget range"),
  message: z.string().min(20, "Tell us a bit more about the project"),
});

type FormValues = z.infer<typeof schema>;

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { budget: "" },
  });

  const onSubmit = async (values: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1100));
    console.info("Contact inquiry", values);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative scroll-mt-28 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something inevitable"
          description="Share a bit about your product, timeline, and goals. We'll reply within one business day."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass glow-border space-y-6 rounded-3xl p-7"
          >
            <div>
              <h3 className="text-xl font-semibold text-white">Studio details</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Prefer calendar booking? Use Book a Call from the navbar for a 20-minute intro.
              </p>
            </div>

            <div className="space-y-4 text-sm text-zinc-300">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-white">
                <Mail className="size-4 text-cyan-300" />
                {SITE.email}
              </a>
              <a href={`tel:${SITE.phone}`} className="flex items-center gap-3 hover:text-white">
                <Phone className="size-4 text-cyan-300" />
                {SITE.phone}
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="size-4 text-cyan-300" />
                {SITE.location}
              </p>
            </div>

            <div className="flex gap-3">
              {[
                { icon: IconTwitter, href: SITE.social.twitter },
                { icon: IconGithub, href: SITE.social.github },
                { icon: IconLinkedin, href: SITE.social.linkedin },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="NovaForge location map"
                src="https://maps.google.com/maps?q=New%20Delhi%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                className="h-56 w-full grayscale invert-[0.9] contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit(onSubmit)}
            className="glass rounded-3xl p-7"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-zinc-400">
                  Name
                </label>
                <Input placeholder="Alex Rivera" {...register("name")} />
                {errors.name ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>
                ) : null}
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-zinc-400">
                  Email
                </label>
                <Input type="email" placeholder="alex@company.com" {...register("email")} />
                {errors.email ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>
                ) : null}
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-zinc-400">
                  Company
                </label>
                <Input placeholder="Acme Inc." {...register("company")} />
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-zinc-400">
                  Budget
                </label>
                <select
                  className="flex h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-foreground outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20"
                  {...register("budget")}
                >
                  <option value="" disabled>
                    Select range
                  </option>
                  <option value="4-8k">₹4,000 – ₹8,000</option>
                  <option value="8-20k">₹8,000 – ₹20,000</option>
                  <option value="20k+">₹20,000+</option>
                  <option value="retainer">Monthly retainer</option>
                </select>
                {errors.budget ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.budget.message}</p>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-2 block text-xs uppercase tracking-[0.18em] text-zinc-400">
                Project details
              </label>
              <Textarea
                placeholder="What are you building, who is it for, and when do you want to launch?"
                {...register("message")}
              />
              {errors.message ? (
                <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>
              ) : null}
            </div>

            <Button type="submit" size="lg" className="mt-6 w-full md:w-auto" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="size-4" />
                  Send Message
                </>
              )}
            </Button>

            {submitted ? (
              <p className="mt-4 text-sm text-cyan-300">
                Message received — we&apos;ll be in touch shortly.
              </p>
            ) : null}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
