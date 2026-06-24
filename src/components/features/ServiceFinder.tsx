"use client";

import { useState } from "react";
import PixelIcon from "@/components/ui/PixelIcon";
import services from "@/data/services.json";

export default function ServiceFinder() {
  const [selected, setSelected] = useState<string | null>(null);

  const serviceIcons: Record<string, string> = {
    "web-dev": "web-dev",
    "ui-ux": "design",
    "mobile-dev": "mobile",
    "data-science": "data-science",
    "graphic-design": "graphic-design",
    seo: "seo",
    "api-automation": "api",
    "hire-expert": "hire",
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center mb-10">
        <p className="font-pixel text-xs sm:text-sm text-primary mb-3">
          INTERAKTIF
        </p>
        <h2 className="font-pixel text-xl sm:text-2xl md:text-3xl text-foreground mb-4">
          APA YANG KAMU BUTUHIN?
        </h2>
        <p className="text-sm sm:text-base text-foreground/70 max-w-lg mx-auto">
          Klik icon di bawah buat liat deskripsi layanannya.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10">
        {services.map((service) => {
          const isActive = selected === service.id;
          return (
            <button
              key={service.id}
              onClick={() => setSelected(isActive ? null : service.id)}
              className={`flex flex-col items-center gap-2 p-4 sm:p-5 rounded-xl transition-all ${
                isActive
                  ? "bg-foreground text-background brutal-border-sm"
                  : "bg-card text-foreground brutal-border-sm brutal-border-hover"
              }`}
            >
              <PixelIcon
                name={serviceIcons[service.id] || "star"}
                className={`w-8 h-8 sm:w-10 sm:h-10 ${
                  isActive ? "text-background" : "text-foreground"
                }`}
              />
              <span className="font-pixel text-[10px] sm:text-xs text-center leading-tight">
                {service.title}
              </span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="max-w-2xl mx-auto bg-card brutal-border rounded-xl p-6 sm:p-8 animate-slide-down">
          {(() => {
            const svc = services.find((s) => s.id === selected);
            if (!svc) return null;
            return (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <PixelIcon
                    name={serviceIcons[svc.id] || "star"}
                    className="w-8 h-8 text-primary"
                  />
                  <div>
                    <h3 className="font-pixel text-sm text-foreground">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-foreground/60">{svc.tagline}</p>
                  </div>
                </div>
                <p className="text-sm text-foreground/70 leading-relaxed mb-4">
                  {svc.description}
                </p>
                <ul className="grid grid-cols-2 gap-2">
                  {svc.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-xs text-foreground/70"
                    >
                      <span className="w-1.5 h-1.5 bg-primary border border-foreground shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </>
            );
          })()}
        </div>
      )}
    </section>
  );
}
