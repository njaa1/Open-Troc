import type { Metadata } from 'next';
import { Phone, Package, Tag, CreditCard, CheckCircle, ArrowRight, HelpCircle } from 'lucide-react';
import { COMPANY } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Dépôt-Vente – Comment ça marche ?',
  description:
    'Déposez vos meubles et objets chez Open Troc La Trinité. Service de dépôt-vente simple, transparent et rémunérateur. Appelez le 04 93 27 96 34.',
  keywords: ['dépôt vente La Trinité', 'déposer meubles occasion', 'vendre meuble 06', 'dépôt vente Alpes-Maritimes'],
};

const steps = [
  { num: '01', icon: Phone, title: 'Prise de contact', desc: "Appelez-nous ou venez au magasin pour nous présenter vos objets. Décrivez leur état, dimensions et photos si possible. Nous vous donnons une réponse rapide.", detail: 'Gratuit & sans engagement' },
  { num: '02', icon: Package, title: 'Dépôt de l\'objet', desc: "Apportez vos objets au magasin (ou nous organisons la récupération). Nous établissons ensemble un contrat de dépôt avec prix de vente convenu.", detail: 'Contrat signé & transparent' },
  { num: '03', icon: Tag, title: 'Mise en vente par Open Troc', desc: "Nous prenons en charge la mise en valeur, l'étiquetage et la présentation de votre article. Photos, visibilité en ligne et en magasin.", detail: 'Durée : 3 à 6 mois selon le prix' },
  { num: '04', icon: CreditCard, title: 'Paiement du déposant', desc: "Une fois l'objet vendu, vous recevez votre part (déduction faite de la commission) par chèque. Le délai de règlement dépend de la date de la vente dans le mois.", detail: 'Règlement par chèque' },
];

const faqs = [
  { q: 'Quels objets acceptez-vous en dépôt ?', a: "Nous acceptons les meubles en bon état, la décoration, l'électroménager fonctionnel, les antiquités et divers objets de maison. Nous nous réservons le droit de refuser des articles en mauvais état ou ne correspondant pas à notre clientèle." },
  { q: 'Quelle est votre commission ?', a: "Notre commission est simple et transparente : 40% pour tout le monde, que vous soyez particulier ou professionnel. Aucune mauvaise surprise, tout est convenu à l'avance lors de la signature du contrat de dépôt." },
  { q: 'Que se passe-t-il si l\'objet n\'est pas vendu ?', a: "La durée de dépôt dépend du prix de l'objet : 3 mois pour les articles de moins de 300 €, et 6 mois pour les articles à 300 € et plus. Passé ce délai, si l'objet n'a pas été vendu, Open Troc se réserve le droit de s'en séparer." },
  { q: 'Proposez-vous la récupération à domicile ?', a: "Oui, pour les meubles volumineux, nous proposons un service de récupération à domicile dans les Alpes-Maritimes. Des frais peuvent s'appliquer selon la distance." },
  { q: 'Sous quel délai suis-je payé après la vente ?', a: "Le règlement se fait par chèque selon la date de vente : si votre objet est vendu entre le 1er et le 15 du mois, vous êtes payé le mois suivant, en début de mois. S'il est vendu entre le 15 et le 30, le paiement intervient deux mois après. Nous vous prévenons dès que votre objet est vendu." },
  { q: 'Combien de temps gardez-vous un meuble que j\'ai acheté ?', a: "Si vous achetez un meuble sans pouvoir l'emporter tout de suite, nous le conservons gratuitement pendant 3 jours maximum, le temps que vous organisiez son transport ou sa livraison. Au-delà de 3 jours, le meuble est remis en vente à votre nom, et Open Troc se réserve le droit de prélever une commission de 40% sur cette nouvelle vente." },
];

export default function DepotVentePage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="bg-[#2c2f31] text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#5cb85c]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#5cb85c]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <span className="inline-flex items-center text-xs font-black tracking-widest uppercase text-[#5cb85c] border border-[#5cb85c]/40 bg-[#5cb85c]/10 px-3 py-1 rounded-full mb-4">Notre service</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-5 max-w-2xl leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
            Le dépôt-vente, <span className="text-[#5cb85c]">simplement</span>
          </h1>
          <p className="text-white/70 text-lg max-w-xl leading-relaxed mb-8">
            Confiez-nous vos objets et nous nous occupons de tout : valorisation, mise en vente et paiement. Simple, rapide et transparent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={COMPANY.phoneHref} className="btn-primary text-base px-8 py-4">
              <Phone size={18} /> Déposer mes objets
            </a>
            <a href="#comment-ca-marche" className="flex items-center gap-2 text-white/70 hover:text-white font-bold py-4 transition-colors">
              Comment ça marche ? <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Steps */}
      <section id="comment-ca-marche" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-flex">Étape par étape</span>
            <h2 className="section-title mb-4">Comment fonctionne le dépôt-vente ?</h2>
            <p className="section-subtitle mx-auto">Un processus clair et transparent de A à Z.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#5cb85c]/20 via-[#5cb85c] to-[#5cb85c]/20" />
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="relative flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#2c2f31] flex items-center justify-center shadow-lg relative z-10">
                      <Icon size={28} className="text-[#5cb85c]" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-[#5cb85c] rounded-full flex items-center justify-center text-white text-xs font-black">
                      {step.num}
                    </div>
                  </div>
                  <h3 className="font-black text-[#2c2f31] text-lg mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">{step.desc}</p>
                  <span className="text-xs text-[#5cb85c] font-bold bg-[#5cb85c]/10 px-3 py-1 rounded-full">{step.detail}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-[#f0f1f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="tag mb-4 inline-flex">Vos avantages</span>
              <h2 className="section-title mb-6">Pourquoi déposer chez nous ?</h2>
              <ul className="space-y-5">
                {[
                  'Aucun effort de votre côté : nous gérons tout',
                  'Prix de vente fixé avec vous, pas imposé',
                  'Visibilité maximale : magasin + présence en ligne',
                  'Équipe expérimentée pour valoriser vos objets',
                  'Stock renouvelé régulièrement : forte attractivité',
                  'Paiement rapide après la vente',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-[#5cb85c] shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <a href={COMPANY.phoneHref} className="btn-primary text-base px-8 py-4">
                  <Phone size={18} /> Nous appeler maintenant
                </a>
              </div>
            </div>
            <div className="bg-[#2c2f31] rounded-3xl p-10 text-white">
              <h3 className="text-2xl font-black mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Commission transparente
              </h3>
              <p className="text-white/70 mb-8">Notre grille est simple et claire, sans mauvaise surprise.</p>
              <div className="space-y-4">
                {[
                  { range: 'Tout le monde', comm: '40%' },
                  
                ].map((row) => (
                  <div key={row.range} className="flex items-center justify-between bg-white/10 rounded-xl px-5 py-4">
                    <span className="text-white/90 text-base font-medium">{row.range}</span>
                    <span className="text-[#5cb85c] font-black text-2xl">{row.comm}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/50 text-xs mt-4">* Commission convenue à la signature du contrat de dépôt.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="tag mb-4 inline-flex">FAQ</span>
            <h2 className="section-title mb-4">Questions fréquentes</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group border-2 border-gray-100 rounded-2xl overflow-hidden">
                <summary className="flex items-start gap-3 p-6 cursor-pointer hover:bg-[#f0f1f2] transition-colors">
                  <HelpCircle size={18} className="text-[#5cb85c] mt-0.5 shrink-0" />
                  <span className="font-bold text-[#2c2f31]">{faq.q}</span>
                </summary>
                <div className="px-6 pb-6 pt-0 text-gray-600 text-sm leading-relaxed border-t border-gray-100">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-gray-500 mb-4">Vous avez d'autres questions ?</p>
            <a href={COMPANY.phoneHref} className="btn-primary">
              <Phone size={16} /> Parlez à notre équipe
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
