import ScrollReveal from "@/components/ui/ScrollReveal";
import ExpertCard from "@/components/cards/ExpertCard";
import CTABanner from "@/components/sections/CTABanner";
import experts from "@/data/experts.json";

export default function HirePage() {
  return (
    <>
      <ScrollReveal as="section" animation="fade-up" className="border-b-[3px] border-foreground pixel-dot-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="font-pixel text-xs sm:text-sm text-primary mb-3">
            HIRE EXPERT
          </p>
          <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">
            SEWA AHLI TERBAIK
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 max-w-xl">
            Butuh tenaga ahli buat projectmu? Pilih dari daftar expert kami,
            bayar per jam atau per project.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal as="section" animation="fade-up" delay={100} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {experts.map((expert) => (
            <ExpertCard key={expert.id} {...expert} />
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal as="section" animation="fade-up" delay={200} className="bg-card border-y-[3px] border-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-pixel text-lg sm:text-xl text-foreground mb-6 text-center">
              BAGAIMANA CARANYA?
            </h2>
            <div className="space-y-6">
              {[
                {
                  step: "01",
                  title: "Pilih Expert",
                  desc: "Lihat daftar expert, filter berdasarkan skill yang kamu butuhin.",
                },
                {
                  step: "02",
                  title: "Konsultasi",
                  desc: "Diskusiin dulu kebutuhan projectnya. Gratis, nggak ada kewajiban.",
                },
                {
                  step: "03",
                  title: "Mulai Project",
                  desc: "Bayar sesuai kesepakatan. Bisa per-jam, per-project, atau bulanan.",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 items-start">
                  <span className="font-pixel text-xs text-primary mt-0.5 shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-semibold text-sm text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-foreground/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <CTABanner href="/contact" variant="primary">
                Konsultasi Sekarang
              </CTABanner>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </>
  );
}
