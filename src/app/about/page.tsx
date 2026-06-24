import ScrollReveal from "@/components/ui/ScrollReveal";
import CTABanner from "@/components/sections/CTABanner";
import team from "@/data/team.json";

export default function AboutPage() {
  return (
    <>
      <ScrollReveal as="section" animation="fade-up" className="border-b-[3px] border-foreground pixel-dot-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="font-pixel text-xs sm:text-sm text-primary mb-3 ">
            TENTANG KAMI
          </p>
          <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">
            CERITA LOEHOER
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 max-w-2xl ">
            Loehoer lahir dari rasa frustasi susahnya cari jasa design dan programming
            yang kualitasnya oke, harganya masuk akal, dan komunikasinya enak.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal as="section" animation="fade-up" delay={100} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-pixel text-lg sm:text-xl text-foreground mb-4 ">
              KENAPA LOEHOER?
            </h2>
            <div className="space-y-4 text-sm text-foreground/70 leading-relaxed ">
              <p>
                Kami percaya setiap project digital itu unik. Makanya kami nggak pake
                template approach. Kita dengerin dulu kebutuhanmu, baru kita saranin solusi
                yang paling pas.
              </p>
              <p>
                Tim kami terdiri dari designer dan developer yang udah bertahun-tahun
                di industri. Dari startup sampai enterprise, kami udah nanganin berbagai
                macam project.
              </p>
              <p>
                Yang paling penting: kami nggak ribet. Komunikasi straightforward,
                no drama, no bloat. Kami fokus deliver hasil yang bikin kamu puas.
              </p>
            </div>
          </div>
          <div className="bg-card brutal-border rounded-xl p-8 ">
            <h3 className="font-pixel text-xs text-primary mb-4">VISI & MISI</h3>
            <div className="space-y-6">
              <div>
                <p className="font-semibold text-sm text-foreground mb-1">Visi</p>
                <p className="text-sm text-foreground/70">
                  Jadi platform jasa digital paling trustworthy di Indonesia.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground mb-1">Misi</p>
                <p className="text-sm text-foreground/70">
                  Menghubungkan talent terbaik dengan project yang tepat, dengan proses
                  yang transparan dan hasil yang berkualitas.
                </p>
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground mb-1">Values</p>
                <p className="text-sm text-foreground/70">
                  Jujur, berkualitas, no BS. Itu aja.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal as="section" animation="fade-up" delay={200} className="bg-accent text-accent-foreground border-y-[3px] border-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="font-pixel text-lg sm:text-xl text-accent-foreground mb-8 text-center ">
            TIM KAMI
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.id}
                className="bg-accent/80 brutal-border-sm rounded-xl p-5 text-center "
              >
                <div className="w-16 h-16 mx-auto mb-3 rounded-lg border-2 border-accent-foreground bg-background/20 flex items-center justify-center text-2xl">
                  {"\u263A"}
                </div>
                <h3 className="font-semibold text-sm text-accent-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-xs text-accent-foreground/70 mb-3">{member.role}</p>
                <p className="text-xs text-accent-foreground/60 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal as="section" animation="fade-up" delay={300} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="font-pixel text-xl sm:text-2xl text-foreground mb-4 ">
          TERTARIK KERJA SAMA?
        </h2>
        <p className="text-foreground/70 mb-6">
          Yuk diskusi, kita bantu wujudkan ide digitalmu.
        </p>
        <CTABanner href="/contact" variant="primary">
          Hubungi Kami
        </CTABanner>
      </ScrollReveal>
    </>
  );
}
