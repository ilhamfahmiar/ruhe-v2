"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Experiences", href: "#experiences" },
  { label: "Services", href: "#services" },
  { label: "Our Story", href: "#our-story" },
  { label: "Journal", href: "#stories" },
];

interface SiteHeaderProps {
  onOpenConsultation: () => void;
}

export default function SiteHeader({ onOpenConsultation }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-black/20 text-white shadow-[0_4px_24px_rgba(0,0,0,0.18)] backdrop-blur-md"
            : "bg-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-editorial items-center justify-between px-5 md:px-10 lg:px-20">
          {/* Left: RUHE Logo */}
          <a
            href="#hero"
            className="flex items-center transition-opacity duration-300 hover:opacity-80"
          >
            <img
              src="/images/logo.png"
              alt="RUHE"
              className="h-10 w-auto object-contain sm:h-12"
            />
          </a>

          {/* Center/Right: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-9 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium uppercase tracking-[0.14em] text-white/85 transition-colors duration-200 hover:text-ruhe-sand"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Top-Right: Consultation CTA + Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="hidden h-11 items-center rounded-[20px] border border-white/50 bg-transparent px-6 text-[12px] font-medium uppercase tracking-[0.16em] text-white transition duration-300 hover:border-white hover:bg-white hover:text-ruhe-midnight lg:inline-flex"
            >
              Contact Us
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Navigation Menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[20px] lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Overlay */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-ruhe-midnight px-6 py-7 text-ruhe-ivory lg:hidden"
        >
          <div className="flex items-center justify-between">
            <a
              href="#hero"
              onClick={() => setMobileOpen(false)}
              className="flex items-center"
            >
              <img
                src="/images/logo.png"
                alt="RUHE"
                className="h-10 w-auto object-contain"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close Navigation Menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[20px] border border-white/20 text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-4xl font-normal tracking-wide text-ruhe-ivory transition hover:text-ruhe-bronze"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-white/15 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsultation();
              }}
              className="flex h-12 w-full items-center justify-center rounded-[20px] bg-ruhe-ivory text-xs font-semibold uppercase tracking-[0.18em] text-ruhe-midnight transition hover:bg-ruhe-bronze hover:text-white"
            >
              Contact Us
            </button>
            <p className="text-center text-xs tracking-wider text-ruhe-muted">
              Curated Journeys · Surabaya
            </p>
          </div>
        </div>
      )}
    </>
  );
}

