"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Spa & Grooming", href: "#grooming" },
  { label: "Planes", href: "#planes" },
  { label: "Blog", href: "#blog" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#inicio" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-pharmavet flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <div>
              <span
                className={`font-bold text-xl tracking-tight transition-colors ${
                  scrolled ? "text-[#0D5C91]" : "text-white"
                }`}
                style={{ fontFamily: "var(--font-poppins)" }}
              >
                PHARMA<span className="text-[#FFB84D]">VET</span>
              </span>
              <p
                className={`text-xs leading-none transition-colors ${
                  scrolled ? "text-gray-400" : "text-white/70"
                }`}
              >
                Clínica Veterinaria
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                  scrolled
                    ? "text-gray-700 hover:text-[#0D5C91] hover:bg-blue-50"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/51987654321?text=Hola%2C%20quisiera%20información%20sobre%20los%20servicios%20veterinarios%20de%20Pharmavet."
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                scrolled
                  ? "border-gray-200 text-gray-600 hover:border-green-400 hover:text-green-600"
                  : "border-white/30 text-white hover:bg-white/10"
              }`}
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <Link
              href="#contacto"
              className="flex items-center gap-2 px-5 py-2.5 bg-pharmavet text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Reservar Cita
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              scrolled ? "text-gray-700" : "text-white"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-gray-700 font-medium hover:bg-blue-50 hover:text-[#0D5C91] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-gray-100">
              <a
                href="https://wa.me/51987654321?text=Hola%2C%20quisiera%20información%20sobre%20los%20servicios%20veterinarios%20de%20Pharmavet."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 border border-green-400 text-green-600 rounded-xl font-medium"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <Link
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center px-4 py-3 bg-pharmavet text-white rounded-xl font-semibold"
              >
                Reservar Cita
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
