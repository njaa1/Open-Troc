'use client';

import { Recycle, ShieldCheck, Banknote, Truck, Clock, ThumbsUp } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  { icon: Recycle,     title: 'Économie circulaire',  desc: "Donnez une seconde vie à vos objets tout en réduisant votre empreinte écologique. Acheter d'occasion, c'est bon pour la planète." },
  { icon: Banknote,    title: 'Économies garanties',  desc: "Trouvez des meubles et objets de qualité à prix réduit. Jusqu'à -70% par rapport au neuf sans compromis sur la qualité." },
  { icon: ShieldCheck, title: 'Sélection rigoureuse', desc: "Chaque article est contrôlé et sélectionné par notre équipe. Seuls les objets en bon état rejoignent notre magasin." },
  { icon: Truck,       title: 'Service de livraison', desc: "Nous proposons un service de livraison et de reprise à domicile pour faciliter vos achats et dépôts." },
  { icon: Clock,       title: 'Vente rapide',         desc: "Grâce à notre clientèle fidèle, vos objets se vendent en moyenne en 3 à 4 semaines." },
  { icon: ThumbsUp,    title: "Équipe de confiance",  desc: "Plus de 35 ans d'expérience. Notre équipe vous accompagne avec professionnalisme et bienveillance." },
];

export function FeaturesSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className="tag mb-4 inline-flex">Nos avantages</span>
          <h2 className="section-title mb-4">Pourquoi choisir Open Troc ?</h2>
          <p className="section-subtitle mx-auto">Bien plus qu'un simple magasin d'occasion : un service complet, humain et de confiance.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                className="group p-8 rounded-2xl border-2 border-gray-100 hover:border-[#5cb85c]/40 hover:shadow-lg hover:shadow-green-500/10 transition-colors duration-300 cursor-default"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="w-12 h-12 bg-[#5cb85c]/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#5cb85c]/20 transition-colors">
                  <Icon size={22} className="text-[#5cb85c]" />
                </div>
                <h3 className="font-black text-[#2c2f31] text-lg mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
