import ScrollReveal from "@/components/ui/ScrollReveal";
import CTABanner from "@/components/sections/CTABanner";

export default function ContactPage() {
  return (
    <>
      <ScrollReveal as="section" animation="fade-up" className="border-b-[3px] border-foreground pixel-dot-grid">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <p className="font-pixel text-xs sm:text-sm text-primary mb-3">
            KONTAK
          </p>
          <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">
            MULAI PROJECT
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 max-w-xl">
            Isi form di bawah atau hubungi langsung. Kami akan respon dalam 1x24 jam.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal as="section" animation="fade-up" delay={100} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <form
              action="https://formspree.io/f/your-form-id"
              method="POST"
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold text-foreground mb-1.5"
                  >
                    Nama <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-3 py-2.5 bg-background border-2 border-foreground rounded-lg text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-foreground mb-1.5"
                  >
                    Email <span className="text-primary">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-3 py-2.5 bg-background border-2 border-foreground rounded-lg text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="john@email.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="block text-xs font-semibold text-foreground mb-1.5"
                >
                  Layanan yang diinginkan
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-3 py-2.5 bg-background border-2 border-foreground rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Pilih layanan...</option>
                  <option value="web-dev">Web Development</option>
                  <option value="ui-ux">UI/UX Design</option>
                  <option value="mobile">Mobile Development</option>
                  <option value="data-science">Data Science & AI</option>
                  <option value="graphic-design">Graphic Design</option>
                  <option value="seo">SEO & Performance</option>
                  <option value="api">API & Automation</option>
                  <option value="hire">Hire Expert</option>
                  <option value="other">Lainnya</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-foreground mb-1.5"
                >
                  Pesan <span className="text-primary">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-3 py-2.5 bg-background border-2 border-foreground rounded-lg text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Ceritain project kamu..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold text-sm brutal-border-sm brutal-border-hover rounded-lg"
              >
                Kirim Pesan
              </button>
            </form>
          </div>

          <div>
            <div className="bg-card brutal-border rounded-xl p-8">
              <h2 className="font-pixel text-xs text-primary mb-6">
                INFO KONTAK
              </h2>
              <div className="space-y-6">
                {[
                  { label: "Email", value: "hello@loehoer.com"},
                  { label: "Social Media", value: "@loehoer"},
                  { label: "Lokasi", value: "Jakarta, Indonesia" },
                  { label: "Response Time", value: "1x24 jam" },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-xs font-semibold text-foreground mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm text-foreground/70">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card brutal-border rounded-xl p-8 mt-6">
              <h2 className="font-pixel text-xs text-primary mb-4">
                SIAP MULAI?
              </h2>
              <p className="text-sm text-foreground/70 mb-4">
                Isi form atau hubungi langsung. Konsultasi pertama gratis,
                nggak ada kewajiban.
              </p>
              <CTABanner href="mailto:hello@loehoer.com" variant="primary">
                hello@loehoer.com
              </CTABanner>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </>
  );
}
