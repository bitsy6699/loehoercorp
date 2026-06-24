import ScrollReveal from "@/components/ui/ScrollReveal";
import ServiceCard from "@/components/cards/ServiceCard";
import CTABanner from "@/components/sections/CTABanner";
import services from "@/data/services.json";

export default function ServicesPage() {
  return (
    <>
      <ScrollReveal as="section" animation="fade-up" className="border-b-[3px] border-foreground pixel-dot-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="font-pixel text-xs sm:text-sm text-primary mb-3">
            LAYANAN
          </p>
          <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">
            MAU BUAT APA?
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 max-w-xl">
            Pilih layanan yang sesuai dengan kebutuhanmu. Kalau bingung, kita bantu konsultasi.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal as="section" animation="fade-up" delay={100} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal as="section" animation="fade-up" delay={200} className="bg-accent text-accent-foreground border-y-[3px] border-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="font-pixel text-xl sm:text-2xl text-accent-foreground mb-4">
            TIDAK YANG KAMU CARI?
          </h2>
          <p className="text-sm sm:text-base text-accent-foreground/70 max-w-md mx-auto mb-6">
            Kami juga menerima project kustom. Ceritain aja apa yang kamu butuhin.
          </p>
          <CTABanner href="/contact" variant="primary">
            Custom Request
          </CTABanner>
        </div>
      </ScrollReveal>
    </>
  );
}
