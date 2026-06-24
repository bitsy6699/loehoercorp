"use client";

import { type ReactNode } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";

type Animation = "fade-up" | "fade-left" | "fade-right" | "fade-in";

interface Props {
  children: ReactNode;
  className?: string;
  animation?: Animation;
  delay?: number;
  threshold?: number;
  as?: "div" | "section";
}

export default function ScrollReveal({
  children,
  className = "",
  animation = "fade-up",
  delay = 0,
  threshold = 0.1,
  as: Tag = "div",
}: Props) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold });

  const animClass = isVisible ? `animate-${animation}` : "opacity-0";

  return (
    <Tag
      ref={ref}
      className={`${animClass} ${className}`}
      style={{
        transition: `opacity 0.6s ease-out, transform 0.6s ease-out`,
        transitionDelay: `${delay}ms`,
        transform: isVisible ? "translateY(0) translateX(0)" : undefined,
      }}
    >
      {children}
    </Tag>
  );
}
