'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { Phone, ArrowRight, Star } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { COMPANY } from '@/lib/data';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Parallax scroll uniquement — pas d'animation d'entrée JS
  const bgY     = useTransform(scrollYProgress, [0, 1], ['0px', '120px']);
  const titleY  = useTransform(scrollYProgress, [0, 1], ['0px', '80px']);
  const subY    = useTransform(scrollYProgress, [0, 1], ['0px', '50px']);
  const fadeOut = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden bg-[#2c2f31]">

      {/* Ligne verte top */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#5cb85c] z-20" />

      {/* Particules parallax */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
        style={{ y: bgY }}
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#5cb85c]"
            style={{
              width: `${1.5 + (i % 3)}px`,
              height: `${1.5 + (i % 3)}px`,
              left: `${(i * 41 + 13) % 100}%`,
              top: `${(i * 57 + 9) % 100}%`,
              opacity: 0.07 + (i % 4) * 0.04,
            }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4 + (i % 5) * 1.2, delay: (i % 6) * 0.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </motion.div>

      {/* Contenu — visible immédiatement, parallax au scroll */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">

        {/* Eyebrow — visible dès le rendu CSS */}
        <motion.p
          className="text-[#5cb85c]/60 text-[10px] tracking-[0.6em] uppercase font-medium mb-6"
          style={{ y: subY, opacity: fadeOut }}
        >
          Dépôt-Vente · La Trinité · Depuis 1990
        </motion.p>

        {/* Titre — AUCUNE animation d'entrée JS, visible instantanément */}
        <motion.h1
          className="font-black text-white leading-tight tracking-tight mb-4"
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(52px, 10vw, 110px)',
            y: titleY,
            opacity: fadeOut,
          }}
        >
          Open <span className="text-[#5cb85c]" style={{ textShadow: '0 0 80px rgba(92,184,92,0.5)' }}>Troc</span>
        </motion.h1>

        {/* Accroche */}
        <motion.p
          className="text-white/50 text-lg sm:text-xl italic mb-3"
          style={{ y: subY, opacity: fadeOut }}
        >
          J&apos;y cours, j&apos;y troc !
        </motion.p>

        {/* Sous-titre */}
        <motion.p
          className="text-white/30 text-sm tracking-widest uppercase mb-10"
          style={{ y: subY, opacity: fadeOut }}
        >
          Meubles · Déco · Antiquités · Électroménager
        </motion.p>

        {/* CTA — léger fade-in uniquement sur les boutons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          style={{ y: subY, opacity: fadeOut }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
        >
          <a href={COMPANY.phoneHref}
            className="flex items-center justify-center gap-3 bg-[#5cb85c] hover:bg-[#3d8b3d] text-white
                       px-8 py-4 rounded-full font-black text-base transition-all hover:-translate-y-1
                       hover:shadow-xl hover:shadow-green-500/40">
            <Phone size={18} />Appeler maintenant
          </a>
          <Link href="/products"
            className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20
                       border-2 border-white/20 text-white px-8 py-4 rounded-full font-bold text-base
                       transition-all hover:-translate-y-1">
            Voir les produits <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>

      {/* Barre inférieure */}
      <div className="absolute bottom-0 left-0 right-0 px-8 sm:px-14 py-4 flex items-center justify-between border-t border-white/5 z-10">
        <div className="flex items-center gap-2 text-white/30 text-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#5cb85c] animate-pulse inline-block" />
          La Trinité · 06340
        </div>
        <div className="flex items-center gap-1.5">
          <Star size={11} className="fill-[#5cb85c] text-[#5cb85c]" />
          <span className="text-white/30 text-xs">4,0 / 5 · 500+ avis</span>
        </div>
      </div>
    </section>
  );
}
