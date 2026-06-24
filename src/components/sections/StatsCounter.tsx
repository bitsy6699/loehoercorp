"use client";

import { useEffect, useRef, useState } from "react";
import PixelIcon from "@/components/ui/PixelIcon";

const stats = [
  { icon: "star", value: 150, suffix: "+", label: "Project Selesai" },
  { icon: "crown", value: 50, suffix: "+", label: "Klien Puas" },
  { icon: "target", value: 4, suffix: "+", label: "Tahun Berjalan" },
  { icon: "handshake", value: 20, suffix: "+", label: "Expert Tersedia" },
];

function useCountUp(target: number, isVisible: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }

    const duration = 1500;
    const steps = 30;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target, isVisible]);

  return count;
}

function StatItem({
  icon,
  value,
  suffix,
  label,
  isVisible,
}: {
  icon: string;
  value: number;
  suffix: string;
  label: string;
  isVisible: boolean;
}) {
  const count = useCountUp(value, isVisible);

  return (
    <div className="text-center">
      <PixelIcon
        name={icon}
        className="w-8 h-8 sm:w-10 sm:h-10 text-primary mx-auto mb-3"
      />
      <p className="font-pixel text-xl sm:text-2xl md:text-3xl text-foreground mb-1">
        {count}
        {suffix}
      </p>
      <p className="text-xs sm:text-sm text-foreground/60">{label}</p>
    </div>
  );
}

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="border-y-[3px] border-foreground bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16" ref={ref}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <StatItem
              key={stat.label}
              {...stat}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
