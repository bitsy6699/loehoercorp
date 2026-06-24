"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Gimana caranya mulai project?",
    a: "Tinggal klik tombol 'Start Project' atau isi form di halaman Contact. Kita akan diskusi dulu gratis, baru kita tentuin scope dan harga.",
  },
  {
    q: "Berapa lama pengerjaannya?",
    a: "Tergantung kompleksitas. Landing page bisa 3-5 hari, web app bisa 2-8 minggu. Kita selalu kasi timeline jelas sebelum mulai.",
  },
  {
    q: "Apakah ada garansi?",
    a: "Ya! Kami kasi garansi revisi 2x dan support 1 bulan setelah project selesai. Kalau ada bug atau error, kita perbaiki gratis.",
  },
  {
    q: "Konsultasi pertama bayar?",
    a: "Gratis! Konsultasi pertama nggak dipungut biaya. Kita dengerin kebutuhanmu, baru kita saranin solusi terbaik.",
  },
  {
    q: "Bisa minta desain sesuai keinginan?",
    a: "Tentu. Kamu mau style Neo-Brutalism kayak website ini atau mau minimalis, modern, atau pixel art? Kita sesuaikan!",
  },
  {
    q: "Kalau proyeknya urgent gimana?",
    a: "Kami terima project dengan timeline kilat. Tapi perlu ekstra biaya dan ketersediaan tim. Diskusikan aja kebutuhan kamu.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-muted border-y-[3px] border-foreground">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center mb-10">
          <p className="font-pixel text-xs sm:text-sm text-primary mb-3">
            MASIH BINGUNG?
          </p>
          <h2 className="font-pixel text-xl sm:text-2xl md:text-3xl text-foreground mb-4">
            PERTANYAAN UMUM
          </h2>
          <p className="text-sm text-foreground/70">
            Beberapa pertanyaan yang sering ditanyain.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="bg-card brutal-border-sm rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left"
                >
                  <span className="text-xs sm:text-sm font-semibold text-foreground">
                    {faq.q}
                  </span>
                  <span
                    className={`text-primary font-pixel text-xs transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 animate-slide-down">
                    <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
