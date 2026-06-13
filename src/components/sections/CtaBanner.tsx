import Link from 'next/link';
import { Phone, MapPin, ArrowRight } from 'lucide-react';
import { COMPANY } from '@/lib/data';

export function CtaBanner() {
  return (
    <section className="py-20 bg-[#f0f1f2]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="tag mb-6 inline-flex">Prêt à commencer ?</span>
        <h2 className="section-title mb-5">Vendez ou trouvez votre prochain coup de cœur</h2>
        <p className="section-subtitle mx-auto mb-10">
          Que vous souhaitiez déposer des objets ou dénicher des trésors, notre équipe vous accueille du lundi au samedi.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={COMPANY.phoneHref}
            className="flex items-center justify-center gap-2 bg-[#5cb85c] hover:bg-[#3d8b3d] text-white px-8 py-4 rounded-full font-black text-base transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/30">
            <Phone size={18} />04 93 27 96 34
          </a>
          <Link href="/depot-vente"
            className="flex items-center justify-center gap-2 border-2 border-[#4a4f52] text-[#4a4f52] hover:bg-[#4a4f52] hover:text-white px-8 py-4 rounded-full font-black text-base transition-all hover:-translate-y-0.5">
            En savoir plus sur le dépôt <ArrowRight size={18} />
          </Link>
          <a href={COMPANY.mapsUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-[#4a4f52] hover:text-[#5cb85c] transition-colors font-bold py-4">
            <MapPin size={18} />4 Bd de l'Oli, La Trinité
          </a>
        </div>
      </div>
    </section>
  );
}
