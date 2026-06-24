"use client";

import { useState } from "react";
import PixelIcon from "@/components/ui/PixelIcon";

const testimonials = [
  {
    quote:
      "Loehoer bikin landing page startup kami dalam 3 hari. Kualitasnya premium banget!",
    name: "Andi Pratama",
    role: "Founder TechStartup",
  },
  {
    quote:
      "Desain UI/UXnya bikin conversion rate naik 40%. Highly recommended!",
    name: "Diana Putri",
    role: "CEO E-Commerce",
  },
  {
    quote:
      "Data analytics dashboard yang mereka buat sangat membantu pengambilan keputusan.",
    name: "Budi Santoso",
    role: "COO FinCorp",
  },
  {
    quote:
      "Tim Loehoer sangat profesional dan fast response. Project selesai tepat waktu.",
    name: "Sari Indah",
    role: "Founder BrandingAgency",
  },
  {
    quote:
      "Aplikasi mobile yang mereka buat smooth banget. UI/UXnya juga keren.",
    name: "Rizky Adi",
    role: "CTO MobileStartup",
  },
];

export default function TestimonialCarousel() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  const t = testimonials[active];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
      <div className="text-center mb-6">
        <p className="font-pixel text-xs sm:text-sm text-primary mb-2">
          TESTIMONI
        </p>
        <h2 className="font-pixel text-lg sm:text-xl md:text-2xl text-foreground">
          KATA MEREKA
        </h2>
      </div>

      <div className="max-w-lg mx-auto">
        <div className="bg-card brutal-border rounded-xl p-5 sm:p-6 text-center">
          <PixelIcon
            name="message"
            className="w-5 h-5 text-primary mx-auto mb-3"
          />
          <p className="text-sm text-foreground/80 leading-relaxed italic mb-4">
            &ldquo;{t.quote}&rdquo;
          </p>
          <div>
            <p className="font-semibold text-sm text-foreground">{t.name}</p>
            <p className="text-xs text-foreground/60">{t.role}</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 mt-4">
          <button
            onClick={prev}
            className="w-8 h-8 border-2 border-foreground rounded-lg bg-background flex items-center justify-center text-xs font-bold hover:bg-muted transition-colors"
          >
            &larr;
          </button>

          <div className="flex gap-1.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-2 h-2 border border-foreground transition-all ${
                  i === active
                    ? "bg-foreground scale-125"
                    : "bg-background hover:bg-muted"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-8 h-8 border-2 border-foreground rounded-lg bg-background flex items-center justify-center text-xs font-bold hover:bg-muted transition-colors"
          >
            &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
