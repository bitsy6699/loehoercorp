import HeroSection from "@/components/sections/HeroSection";
import ServiceCard from "@/components/cards/ServiceCard";
import ServiceFinder from "@/components/features/ServiceFinder";
import StatsCounter from "@/components/sections/StatsCounter";
import TestimonialCarousel from "@/components/sections/TestimonialCarousel";
import FAQSection from "@/components/sections/FAQSection";
import CTABanner from "@/components/sections/CTABanner";
import services from "@/data/services.json";

export default function Home() {
  const featuredServices = services.slice(0, 4);

  return (
    <>
      <HeroSection />

      <ServiceFinder />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-10">
          <p className="font-pixel text-xs sm:text-sm text-primary mb-3">
            LAYANAN UNGGULAN
          </p>
          <h2 className="font-pixel text-xl sm:text-2xl md:text-3xl text-foreground mb-4">
            PALING SERING DIPESAN
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>

        <div className="text-center mt-10">
          <CTABanner href="/services" variant="outline">
            Lihat Semua Layanan
          </CTABanner>
        </div>
      </section>

      <section className="bg-accent text-accent-foreground border-y-[3px] border-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <p className="font-pixel text-xs sm:text-sm text-primary mb-3">
            KENAPA LOEHOER?
          </p>
          <h2 className="font-pixel text-xl sm:text-2xl md:text-3xl mb-8">
            KOK PILIH KAMI?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                num: "01",
                title: "No BS Approach",
                desc: "Kami ngomong jujur. Nggak ada janji muluk yang nggak bisa ditepatin.",
              },
              {
                num: "02",
                title: "Quality First",
                desc: "Setiap project dikerjakan dengan standar kualitas tinggi. Code rapih, design premium.",
              },
              {
                num: "03",
                title: "Fast Response",
                desc: "Butuh sesuatu? Kami nggak menghilang. Fast response, reliable, dan professional.",
              },
            ].map((item) => (
              <div key={item.num} className="text-left">
                <span className="font-pixel text-xs text-primary/80 mb-2 block">
                  {item.num}
                </span>
                <h3 className="font-semibold text-base mb-2">{item.title}</h3>
                <p className="text-sm text-accent-foreground/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsCounter />

      <TestimonialCarousel />

      <FAQSection />

      <section className="bg-primary/10 border-y-[3px] border-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="font-pixel text-xl sm:text-2xl md:text-3xl text-foreground mb-4">
            SIAP MULAI?
          </h2>
          <p className="text-sm sm:text-base text-foreground/70 max-w-md mx-auto mb-8">
            Konsultasi gratis. Nggak ada kewajiban. Ceritain aja ide kamu, kita bantu wujudkan.
          </p>
          <CTABanner href="/contact" variant="primary">
            Hubungi Kami
          </CTABanner>
        </div>
      </section>
    </>
  );
}
