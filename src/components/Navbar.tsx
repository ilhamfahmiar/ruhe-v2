"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#HomeRuhe" },
  { label: "About", href: "#About" },
  { label: "Services", href: "#Services" },
  { label: "Contact Us", href: "#Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled
          ? "bg-black/45 shadow-[0_0_30px_0_rgba(0,0,0,0.69)] backdrop-blur-[20px] backdrop-saturate-[1.8]"
          : "bg-transparent"
        }`}
    >
      <div className="mx-auto flex max-w-[1140px] items-center justify-between px-5 py-3">
        <a href="#HomeRuhe" className="flex items-center">
          <img
            src="/images/logo.png"
            alt="logo"
            className="h-10 w-auto object-contain sm:h-12"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-[15px] md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-5 py-4 text-[15px] font-medium text-white transition hover:text-white/75"
              style={{ fontFamily: '"Poppins", sans-serif' }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="rounded-md p-2 text-white md:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-black/95 px-6 py-4 backdrop-blur-lg md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-[15px] font-medium text-white hover:text-[#6528F7]"
                style={{ fontFamily: '"Poppins", sans-serif' }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
