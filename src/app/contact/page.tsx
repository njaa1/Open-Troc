import type { Metadata } from 'next';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { COMPANY, HOURS } from '@/lib/data';
import { ContactForm } from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact & Horaires – Open Troc La Trinité',
  description:
    'Contactez Open Troc à La Trinité : 04 93 27 96 34. 4 Boulevard de l\'Oli, 06340 La Trinité. Ouvert du lundi au samedi : 9h-12h30 et 14h15-18h.',
  keywords: ['contact Open Troc La Trinité', 'horaires dépôt vente La Trinité', 'adresse Open Troc'],
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-[#2c2f31] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="tag border-[#5cb85c]/30 text-[#5cb85c] bg-[#5cb85c]/10 mb-4 inline-flex">Contactez-nous</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
            On est là pour vous
          </h1>
          <p className="text-white/70 text-lg max-w-xl">
            Une question, un projet de dépôt ou une envie de venir découvrir le magasin ? N'hésitez pas !
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Phone */}
            <div className="bg-[#5cb85c]/5 border border-[#5cb85c]/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-[#5cb85c] rounded-xl flex items-center justify-center">
                  <Phone size={18} className="text-white" />
                </div>
                <h3 className="font-bold text-[#2c2f31]">Téléphone</h3>
              </div>
              <a
                href={COMPANY.phoneHref}
                className="text-2xl font-bold text-[#2c2f31] hover:text-[#5cb85c] transition-colors"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {COMPANY.phone}
              </a>
              <p className="text-gray-500 text-sm mt-1">Réponse immédiate pendant les heures d'ouverture</p>
            </div>

            {/* Address */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#2c2f31] rounded-xl flex items-center justify-center">
                  <MapPin size={18} className="text-[#5cb85c]" />
                </div>
                <h3 className="font-bold text-[#2c2f31]">Adresse</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {COMPANY.address}<br />
                {COMPANY.zip} {COMPANY.city}<br />
                {COMPANY.region}, {COMPANY.country}
              </p>
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#5cb85c] text-sm font-semibold mt-3 hover:underline"
              >
                Ouvrir dans Google Maps →
              </a>
            </div>

            {/* Email */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-[#2c2f31] rounded-xl flex items-center justify-center">
                  <Mail size={18} className="text-[#5cb85c]" />
                </div>
                <h3 className="font-bold text-[#2c2f31]">Email</h3>
              </div>
              <a href={`mailto:${COMPANY.email}`} className="text-gray-700 hover:text-[#2c2f31] transition-colors text-sm">
                {COMPANY.email}
              </a>
            </div>

            {/* Hours */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#2c2f31] rounded-xl flex items-center justify-center">
                  <Clock size={18} className="text-[#5cb85c]" />
                </div>
                <h3 className="font-bold text-[#2c2f31]">Horaires d'ouverture</h3>
              </div>
              <ul className="space-y-2">
                {HOURS.map((h) => (
                  <li key={h.day} className={`flex justify-between text-sm ${!h.open ? 'text-gray-400' : 'text-gray-700'}`}>
                    <span className={!h.open ? '' : 'font-medium'}>{h.day}</span>
                    <span className={h.open ? 'text-[#2c2f31] font-semibold' : 'text-red-400'}>{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form + Map */}
          <div className="lg:col-span-3 space-y-8">
            {/* Contact form */}
            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#2c2f31] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Envoyez-nous un message
              </h2>
              <p className="text-gray-500 text-sm mb-6">Nous répondons dans les 24 heures.</p>
              <ContactForm />
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden shadow-sm border border-gray-100 h-80">
              <iframe
                title="Localisation Open Troc La Trinité"
                src={`https://maps.google.com/maps?q=${encodeURIComponent("Open Troc, 4 Boulevard de l'Oli, 06340 La Trinité")}&t=&z=17&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
