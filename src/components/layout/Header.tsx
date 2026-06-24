"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home"},
    { href: "/services", label: "Services"},
    { href: "/portfolio", label: "Portfolio"},
    { href: "/hire", label: "Hire"},
    { href: "/about", label: "About"},
    { href: "/contact", label: "Contact"},
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b-[3px] border-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link
            href="/"
            className="font-pixel text-xs sm:text-sm tracking-tight text-foreground hover:text-primary transition-colors"
          >
            LOEHOER
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-colors rounded`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/contact"
              className="px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground brutal-border-sm brutal-border-hover"
            >
              Start Project
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 border-2 border-foreground"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-0.5 bg-foreground mb-1" />
            <div className="w-5 h-0.5 bg-foreground mb-1" />
            <div className="w-5 h-0.5 bg-foreground" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t-[3px] border-foreground bg-background">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-3 py-2 text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-colors rounded`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground brutal-border-sm text-center"
            >
              Start Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
