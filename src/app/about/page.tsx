import type { Metadata } from 'next';
import Image from 'next/image';
import { Heart, Leaf, Users, Award, Phone, ArrowRight } from 'lucide-react';
import { COMPANY } from '@/lib/data';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'À Propos – Notre Histoire',
  description:
    "Découvrez l'histoire d'Open Troc, spécialiste du dépôt-vente à La Trinité depuis plus de 35 ans. Une entreprise familiale engagée pour l'économie circulaire.",
};

const values = [
  {
    icon: Heart,
    title: 'Passion & bienveillance',
    desc: "Nous aimons les objets et les gens. Chaque article a une histoire, chaque client mérite un accueil chaleureux.",
  },
  {
    icon: Leaf,
    title: 'Économie circulaire',
    desc: "Acheter d'occasion, c'est donner une seconde vie aux objets, réduire les déchets et consommer de façon responsable.",
  },
  {
    icon: Users,
    title: 'Service humain',
    desc: "Ici, pas de robot ni de chatbot. Une vraie équipe à votre écoute, disponible et de bon conseil.",
  },
  {
    icon: Award,
    title: 'Expertise & confiance',
    desc: "Plus de 35 ans dans le métier. Nous connaissons la valeur des objets et nous vous conseillons avec honnêteté.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-[#2c2f31] text-white py-20 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#5cb85c]/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="tag border-[#5cb85c]/30 text-[#5cb85c] bg-[#5cb85c]/10 mb-4 inline-flex">Notre histoire</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                Une passion familiale depuis{' '}
                <span className="text-[#5cb85c]">1990</span>
              </h1>
              <p className="text-white/70 text-lg max-w-xl leading-relaxed">
                Open Troc, c&apos;est l&apos;histoire d&apos;une famille qui croit en la valeur des objets et en la beauté du réemploi.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/open-troc-plaque.png" alt="Logo Open Troc - Dépôt-Vente depuis 1990"
                className="w-full max-w-md rounded-2xl shadow-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/devanture.jpg"
                  alt="Devanture du magasin Open Troc La Trinité"
                  width={800}
                  height={600}
                  className="w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#5cb85c] text-white p-6 rounded-2xl shadow-xl hidden md:block">
                <p className="text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>35+</p>
                <p className="text-sm text-white/80">ans d'expertise</p>
              </div>
            </div>

            <div>
              <span className="tag mb-5 inline-flex">Notre ADN</span>
              <h2 className="section-title mb-6">Né de la passion pour les belles choses</h2>
              <div className="space-y-5 text-gray-600 leading-relaxed">
                <p>
                  Fondé en 1990 dans le cœur de La Trinité, Open Troc est bien plus qu'un simple dépôt-vente. 
                  C'est un projet de famille, né de la conviction que les beaux objets méritent de circuler plutôt que de finir oubliés dans une cave ou en déchèterie.
                </p>
                <p>
                  Notre fondateur, passionné de mobilier et de décoration, a voulu créer un espace où vendeurs et acheteurs se retrouvent autour d'objets qui ont du caractère. 
                  Un lieu où l'on prend le temps d'écouter, de conseiller et de trouver la bonne solution pour chacun.
                </p>
                <p>
                  Aujourd'hui, avec plus de 500 avis clients sur Google et une note de 4,0/5, nous sommes fiers d'être la référence du dépôt-vente dans les Alpes-Maritimes. 
                  Notre magasin de La Trinité reçoit chaque semaine des centaines de visiteurs qui viennent chercher cette pièce unique qui manquait à leur intérieur.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/contact" className="btn-primary text-base px-8 py-4">
                  Venez nous rencontrer <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-flex">Ce qui nous anime</span>
            <h2 className="section-title mb-4">Nos valeurs</h2>
            <p className="section-subtitle mx-auto">Des convictions profondes qui guident chacune de nos actions au quotidien.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all group">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 bg-[#2c2f31] rounded-2xl flex items-center justify-center shrink-0">
                      <Icon size={24} className="text-[#5cb85c]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#2c2f31] text-xl mb-3">{v.title}</h3>
                      <p className="text-gray-500 leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-20 bg-[#2c2f31] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Venez nous rencontrer en magasin
          </h2>
          <p className="text-white/70 mb-8 text-lg">
            Notre équipe sera heureuse de vous accueillir, répondre à vos questions et vous aider à trouver la pièce parfaite.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={COMPANY.phoneHref} className="btn-primary text-base px-8 py-4">
              <Phone size={18} /> Appelez-nous
            </a>
            <Link href="/contact" className="flex items-center gap-2 text-white/70 hover:text-white font-semibold py-4 transition-colors">
              Voir nos horaires & adresse <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
