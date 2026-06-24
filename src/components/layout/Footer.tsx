import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground border-t-[3px] border-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-pixel text-sm mb-4">LOEHOER</h3>
            <p className="text-sm text-accent-foreground/80 leading-relaxed">
              Platform jasa design dan programming. Wujudkan ide digitalmu bersama kami.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Services</h4>
            <ul className="space-y-2">
              {["Web Development", "UI/UX Design", "Mobile App", "Data Science", "Graphic Design"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="/services"
                      className="text-sm text-accent-foreground/70 hover:text-accent-foreground transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Company</h4>
            <ul className="space-y-2">
              {[
                { href: "/about", label: "About"},
                { href: "/portfolio", label: "Portfolio"},
                { href: "/hire", label: "Hire Expert"},
                { href: "/contact", label: "Contact"},
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm text-accent-foreground/70 hover:text-accent-foreground transition-colors`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-accent-foreground/70">
              <li>hello@loehoer.com</li>
              <li>@loehoer</li>
              <li>Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-accent-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-accent-foreground/60">
            &copy; {new Date().getFullYear()} Loehoer. All rights reserved.
          </p>
          <p className="text-xs text-accent-foreground/60">
            Icons by{" "}
            <a
              href="https://www.streamlinehq.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-accent-foreground"
            >
              Streamline
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
