"use client";

import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
};

export function MagneticButton({
  children,
  className,
  strength = 28,
  onClick,
  href,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPosition({ x: x * 0.25, y: y * 0.25 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18, mass: 0.4 }}
      style={{ transformOrigin: "center" }}
      className={cn("inline-flex will-change-transform", className)}
    >
      <motion.span
        animate={{ x: position.x * (strength / 100), y: position.y * (strength / 100) }}
        transition={{ type: "spring", stiffness: 280, damping: 16 }}
        className="inline-flex"
      >
        {children}
      </motion.span>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className="inline-flex" onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className="inline-flex" onClick={onClick}>
      {content}
    </button>
  );
}
