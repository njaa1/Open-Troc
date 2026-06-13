import Link from 'next/link';
import { Phone, MapPin, Clock, Mail, ChevronRight, Star } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#2c2f31] text-white">
      {/* Bande verte top */}
      <div className="h-1.5 bg-[#5cb85c]" />

      {/* CTA band */}
      <div className="bg-[#5cb85c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white font-black text-lg text-center sm:text-left"
            style={{ fontFamily: 'Playfair Display, serif' }}>
            Vous avez des objets à vendre ? On s'occupe de tout !
          </p>
          <a href="tel:+33493279634"
            className="flex items-center gap-2 bg-white text-[#5cb85c] hover:bg-gray-50 px-6 py-3 rounded-full font-black text-sm transition-all whitespace-nowrap">
            <Phone size={16} />
            04 93 27 96 34
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#5cb85c] rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-lg">»</span>
              </div>
              <div>
                <p className="brand-font font-bold text-lg text-white tracking-wide">Open Troc</p>
                <p className="text-[10px] text-[#5cb85c] font-semibold italic tracking-wide mt-1">j&apos;y cours, j&apos;y troc !</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre dépôt-vente de confiance à La Trinité depuis plus de 35 ans. Meubles, décoration, électroménager d'occasion.
            </p>
            <div className="flex items-center gap-2 mt-4">
              {[...Array(4)].map((_, i) => (
                <Star key={i} size={14} className="text-[#5cb85c] fill-[#5cb85c]" />
              ))}
              <Star size={14} className="text-[#5cb85c]/30 fill-[#5cb85c]/30" />
              <span className="text-sm text-gray-400 ml-1">4,0/5 · 500+ avis</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-black text-white mb-5 text-sm tracking-wider uppercase" style={{ fontFamily: 'Playfair Display, serif' }}>Navigation</h3>
            <ul className="space-y-3">
              {[
                { href: '/products', label: 'Nos Produits' },
                { href: '/depot-vente', label: 'Dépôt-Vente' },
                { href: '/about', label: 'À Propos' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-[#5cb85c] text-sm transition-colors group font-medium">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-black text-white mb-5 text-sm tracking-wider uppercase" style={{ fontFamily: 'Playfair Display, serif' }}>Contact</h3>
            <ul className="space-y-4">
              <li>
                <a href="tel:+33493279634" className="flex items-start gap-3 text-gray-400 hover:text-[#5cb85c] text-sm transition-colors">
                  <Phone size={15} className="mt-0.5 text-[#5cb85c] shrink-0" />
                  <span>04 93 27 96 34</span>
                </a>
              </li>
              <li>
                <a href="mailto:Contact.opentroc@gmail.com" className="flex items-start gap-3 text-gray-400 hover:text-[#5cb85c] text-sm transition-colors">
                  <Mail size={15} className="mt-0.5 text-[#5cb85c] shrink-0" />
                  <span>Contact.opentroc@gmail.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin size={15} className="mt-0.5 text-[#5cb85c] shrink-0" />
                  <span>4 Boulevard de l'Oli<br />06340 La Trinité</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Horaires */}
          <div>
            <h3 className="font-black text-white mb-5 text-sm tracking-wider uppercase" style={{ fontFamily: 'Playfair Display, serif' }}>Horaires</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <Clock size={14} className="mt-0.5 text-[#5cb85c] shrink-0" />
                <div>
                  <p className="text-white font-bold">Lundi – Samedi</p>
                  <p>9h00 – 12h30</p>
                  <p>14h15 – 18h00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="mt-0.5 text-[#5cb85c] shrink-0" />
                <div>
                  <p className="text-white font-bold">Dimanche</p>
                  <p className="text-red-400">Fermé</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Open Troc La Trinité. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link href="/mentions-legales" className="hover:text-white transition-colors">Mentions légales</Link>
            <Link href="/politique-confidentialite" className="hover:text-white transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
