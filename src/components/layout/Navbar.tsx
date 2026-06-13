'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Menu, X, ChevronRight } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/products', label: 'Nos Produits' },
  { href: '/depot-vente', label: 'Dépôt-Vente' },
  { href: '/about', label: 'À Propos' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/96 backdrop-blur-md shadow-md py-3' : 'bg-[#2c2f31]/80 backdrop-blur-sm py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#5cb85c] rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-base">»</span>
            </div>
            <div>
              <p className={`brand-font font-bold text-lg leading-none tracking-wide transition-colors ${scrolled ? 'text-[#2c2f31]' : 'text-white'}`}>
                Open Troc
              </p>
              <p className="text-[10px] font-semibold italic tracking-wide text-[#5cb85c] mt-1">
                j&apos;y cours, j&apos;y troc !
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={`text-sm font-semibold transition-colors hover:text-[#5cb85c] ${
                  scrolled ? 'text-[#4a4f52]' : 'text-white/90'
                }`}>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+33493279634"
              className="flex items-center gap-2 bg-[#5cb85c] hover:bg-[#3d8b3d] text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/30">
              <Phone size={15} />
              04 93 27 96 34
            </a>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-[#2c2f31]' : 'text-white'}`}
            aria-label="Menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 py-6 space-y-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3 px-4 rounded-xl text-[#2c2f31] hover:bg-[#5cb85c]/10 font-semibold transition-colors">
                {link.label}
                <ChevronRight size={16} className="text-gray-400" />
              </Link>
            ))}
            <div className="pt-4">
              <a href="tel:+33493279634"
                className="flex items-center justify-center gap-2 w-full bg-[#5cb85c] text-white py-3 rounded-full font-bold">
                <Phone size={16} />
                04 93 27 96 34
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
