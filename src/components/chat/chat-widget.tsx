"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Message = { role: "bot" | "user"; text: string };

const replies: Record<string, string> = {
  pricing:
    "Our Startup package begins around ₹4,000. Business engagements typically start near ₹8,000. Share your scope and we'll recommend a fit.",
  services:
    "We design and build web platforms, mobile apps, AI features, dashboards, APIs, and cloud systems.",
  timeline:
    "Most MVPs ship in 4–8 weeks depending on scope. Complex platforms are planned in phased releases.",
  default:
    "Thanks for reaching out! Ask about services, pricing, timelines, or drop a note via the contact form and a human will follow up.",
};

function getReply(input: string) {
  const value = input.toLowerCase();
  if (value.includes("price") || value.includes("cost") || value.includes("pricing"))
    return replies.pricing;
  if (value.includes("service") || value.includes("build") || value.includes("offer"))
    return replies.services;
  if (value.includes("time") || value.includes("how long") || value.includes("week"))
    return replies.timeline;
  return replies.default;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hi — I'm Nova, the studio assistant. Ask about services, pricing, or timelines.",
    },
  ]);

  const send = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMessage: Message = { role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: getReply(trimmed) }]);
    }, 450);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[90]">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="glass mb-3 flex h-[420px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-400">
                  <Bot className="size-4 text-white" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Nova Assistant</p>
                  <p className="text-[11px] text-cyan-300">Online</p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((message, i) => (
                <div
                  key={`${message.role}-${i}`}
                  className={
                    message.role === "bot"
                      ? "max-w-[85%] rounded-2xl bg-white/5 px-3 py-2 text-sm text-zinc-200"
                      : "ml-auto max-w-[85%] rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-2 text-sm text-white"
                  }
                >
                  {message.text}
                </div>
              ))}
            </div>

            <form
              className="flex gap-2 border-t border-white/10 p-3"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about pricing..."
                className="h-10"
              />
              <Button type="submit" size="icon" aria-label="Send message">
                <Send className="size-4" />
              </Button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Button
        size="lg"
        className="shadow-[0_0_30px_rgba(124,58,237,0.45)]"
        onClick={() => setOpen((v) => !v)}
      >
        <Bot className="size-4" />
        Chat
      </Button>
    </div>
  );
}
