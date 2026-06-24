"use client";

import { useEffect, useState } from "react";
import CTABanner from "@/components/sections/CTABanner";
import PixelIcon from "@/components/ui/PixelIcon";
import PixelCharacter from "@/components/ui/PixelCharacter";
import ScrollReveal from "@/components/ui/ScrollReveal";

const taglines = [
  "DESIGN • CODE • INOVASI",
  "KREATIF • FUNGSIONAL • IMPAKTIF",
  "CEPAT • BERSIH • PROFESIONAL",
];

const floatingIcons = [
  { name: "star", top: "15%", left: "8%", delay: "0s", size: "w-6 h-6" },
  { name: "startup", top: "25%", right: "12%", delay: "0.5s", size: "w-8 h-8" },
  { name: "target", bottom: "20%", left: "15%", delay: "1s", size: "w-5 h-5" },
  { name: "crown", top: "10%", right: "25%", delay: "1.5s", size: "w-6 h-6" },
  { name: "handshake", bottom: "30%", right: "8%", delay: "0.8s", size: "w-7 h-7" },
];

export default function HeroSection() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((i) => (i + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const blink = setInterval(() => {
      setShowCursor((c) => !c);
    }, 530);
    return () => clearInterval(blink);
  }, []);

  return (
    <section className="relative overflow-hidden border-b-[3px] border-foreground pixel-dot-grid">
        <ScrollReveal animation="fade-up" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="max-w-3xl relative z-10 flex-1">
            <p className="font-pixel text-xs sm:text-sm text-primary mb-4 h-4">
              {taglines[taglineIndex]}
              <span
                className={`ml-1 inline-block w-2 h-3 bg-primary transition-opacity ${
                  showCursor ? "opacity-100" : "opacity-0"
                }`}
              />
            </p>

            <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground mb-6">
              WUJUDKAN IDE
              <br />
              DIGITALMU
              <br />
              <span className="text-primary">BERSAMA KAMI</span>
            </h1>

            <p className="text-base sm:text-lg text-foreground/70 max-w-xl mb-8 leading-relaxed">
              Dari web design, UI/UX, data science, sampai hire expert —
              Loehoer siap bantu setiap langkah perjalanan digitalmu.
            </p>

            <div className="flex flex-wrap gap-4">
              <CTABanner href="/services" variant="primary">
                Lihat Jasa Kami
              </CTABanner>
              <CTABanner href="/contact" variant="secondary">
                Konsultasi Gratis
              </CTABanner>
            </div>
          </div>

          <div className="shrink-0 pixel-float">
            <PixelCharacter className="scale-[1.8] sm:scale-[2.2]" />
          </div>
        </div>
      </ScrollReveal>

      {floatingIcons.map((icon, i) => (
        <div
          key={i}
          className={`absolute hidden sm:block floating-icon${icon.delay !== "0s" ? "-delayed" : ""}`}
          style={{
            top: icon.top,
            left: icon.left,
            right: icon.right,
            bottom: icon.bottom,
          }}
        >
          <PixelIcon
            name={icon.name}
            className={`${icon.size} text-primary/30`}
          />
        </div>
      ))}

      <div className="absolute -bottom-6 -right-6 sm:-right-12 w-48 h-48 sm:w-72 sm:h-72 border-[3px] border-foreground bg-primary/10 rounded-xl hidden sm:block" />
      <div className="absolute top-12 right-12 w-6 h-6 sm:w-8 sm:h-8 bg-warning border-2 border-foreground rotate-12 hidden sm:block floating-icon" />
      <div className="absolute bottom-20 left-1/3 w-4 h-4 sm:w-5 sm:h-5 bg-secondary border-2 border-foreground -rotate-6 hidden sm:block floating-icon-delayed" />
    </section>
  );
}
