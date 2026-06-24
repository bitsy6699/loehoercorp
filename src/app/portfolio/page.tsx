"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTABanner from "@/components/sections/CTABanner";
import portfolio from "@/data/portfolio.json";

const categories = ["Semua", ...new Set(portfolio.map((p) => p.category))];

const categoryIcons: Record<string, string> = {
  "Web Development": "web-dev",
  "UI/UX Design": "design",
  "Mobile Development": "mobile",
  "Data Science": "data-science",
  "Graphic Design": "graphic-design",
  "SEO & Performance": "seo",
};

import dynamic from "next/dynamic";
const PortfolioCard = dynamic(() => import("@/components/cards/PortfolioCard"));

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filtered =
    activeCategory === "Semua"
      ? portfolio
      : portfolio.filter((p) => p.category === activeCategory);

  return (
    <>
      <ScrollReveal as="section" animation="fade-up" className="border-b-[3px] border-foreground pixel-dot-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="font-pixel text-xs sm:text-sm text-primary mb-3">
            PORTFOLIO
          </p>
          <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">
            KARYA KAMI
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 max-w-xl">
            Beberapa project yang udah kami kerjain. Bisa jadi inspirasi buat projectmu.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal as="section" animation="fade-up" delay={100} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs font-pixel rounded brutal-border-sm transition-all ${
                activeCategory === cat
                  ? "bg-foreground text-background"
                  : "bg-background text-foreground hover:bg-muted"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <PortfolioCard key={item.id} {...item} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-foreground/60 py-12">
            Belum ada portfolio di kategori ini.
          </p>
        )}
      </ScrollReveal>

      <ScrollReveal as="section" animation="fade-up" delay={200} className="bg-primary/10 border-y-[3px] border-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="font-pixel text-xl sm:text-2xl text-foreground mb-4">
            MAU KAYAK GINI JUGA?
          </h2>
          <p className="text-foreground/70 mb-6">
            Kita bantu wujudkan project impianmu dengan kualitas yang sama.
          </p>
          <CTABanner href="/contact" variant="primary">
            Diskusi Yuk
          </CTABanner>
        </div>
      </ScrollReveal>
    </>
  );
}
