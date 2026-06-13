export const COMPANY = {
  name: 'Open Troc',
  phone: '04 93 27 96 34',
  phoneHref: 'tel:+33493279634',
  email: 'Contact.opentroc@gmail.com',
  address: "4 Boulevard de l'Oli",
  city: 'La Trinité',
  zip: '06340',
  region: 'Alpes-Maritimes',
  country: 'France',
  googleRating: 4.0,
  reviewCount: '500+',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2884.5!2d7.3147!3d43.7358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12cdd7!2sOpen+Troc!5e0!3m2!1sfr!2sfr!4v1700000000000',
  mapsUrl: 'https://goo.gl/maps/opentroc-latrinite',
};

export const HOURS = [
  { day: 'Lundi',    hours: '9h00 – 12h30  ·  14h15 – 18h00', open: true },
  { day: 'Mardi',    hours: '9h00 – 12h30  ·  14h15 – 18h00', open: true },
  { day: 'Mercredi', hours: '9h00 – 12h30  ·  14h15 – 18h00', open: true },
  { day: 'Jeudi',    hours: '9h00 – 12h30  ·  14h15 – 18h00', open: true },
  { day: 'Vendredi', hours: '9h00 – 12h30  ·  14h15 – 18h00', open: true },
  { day: 'Samedi',   hours: '9h00 – 12h30  ·  14h15 – 18h00', open: true },
  { day: 'Dimanche', hours: 'Fermé', open: false },
];

export const REVIEWS = [
  { id: 1, name: 'Marie-Christine B.', rating: 5, date: 'il y a 2 semaines', text: "Très belle découverte ! J'ai trouvé une commode ancienne magnifique à un prix imbattable. Le personnel est accueillant et de bon conseil. Je reviendrai sans hésiter !", avatar: 'MC' },
  { id: 2, name: 'Patrick D.', rating: 5, date: 'il y a 1 mois', text: "J'ai déposé plusieurs meubles et tout a été vendu en moins de 3 semaines. Processus simple, équipe professionnelle. Le paiement a été rapide. Parfait !", avatar: 'PD' },
  { id: 3, name: 'Sophie L.', rating: 4, date: 'il y a 3 semaines', text: 'Magasin bien achalandé avec des objets de qualité. Les prix sont corrects et le personnel sympa. Quelques trésors dénichés pour ma nouvelle déco.', avatar: 'SL' },
  { id: 4, name: 'Jean-François M.', rating: 5, date: 'il y a 2 mois', text: "Le meilleur dépôt-vente des Alpes-Maritimes selon moi. Large choix, rotation régulière des articles, bonne organisation. Idéal pour trouver des meubles uniques.", avatar: 'JF' },
  { id: 5, name: 'Isabelle R.', rating: 4, date: 'il y a 5 jours', text: "Très satisfaite de mon expérience de dépôt. Contrat clair, commission raisonnable. Mon salon a été vendu rapidement. Je recommande !", avatar: 'IR' },
  { id: 6, name: 'Thierry V.', rating: 5, date: 'il y a 1 semaine', text: "Superbe magasin, on y passe un bon moment à chercher des pépites. J'ai trouvé une table basse en marbre sublime. Bravo pour la sélection des articles !", avatar: 'TV' },
];

export const CATEGORIES = [
  { id: 'meubles', label: 'Meubles', icon: '🛋️', count: 142 },
  { id: 'decoration', label: 'Décoration', icon: '🪴', count: 87 },
  { id: 'electromenager', label: 'Électroménager', icon: '🫙', count: 64 },
  { id: 'antiquites', label: 'Antiquités', icon: '🏺', count: 38 },
  { id: 'divers', label: 'Divers', icon: '✨', count: 95 },
];

export const PRODUCTS = [
  { id: 1, category: 'meubles', name: 'Canapé 3 places tissu gris', price: 380, condition: 'Très bon état', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=450&fit=crop', badge: 'Coup de coeur' },
  { id: 2, category: 'meubles', name: 'Table à manger chêne massif 6 pers.', price: 450, condition: 'Excellent état', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600&h=450&fit=crop', badge: 'Nouveauté' },
  { id: 3, category: 'decoration', name: 'Miroir dorée style baroque 80x120', price: 180, condition: 'Bon état', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&h=450&fit=crop', badge: null },
  { id: 4, category: 'meubles', name: 'Armoire en bois massif 2 portes', price: 290, condition: 'Très bon état', image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600&h=450&fit=crop', badge: null },
  { id: 5, category: 'electromenager', name: 'Réfrigérateur Samsung No-frost', price: 220, condition: 'Très bon état', image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600&h=450&fit=crop', badge: 'Promos' },
  { id: 6, category: 'decoration', name: 'Lustre en cristal vintage 5 branches', price: 135, condition: 'Bon état', image: 'https://images.unsplash.com/photo-1513506003901-1e6a35068a35?w=600&h=450&fit=crop', badge: null },
  { id: 7, category: 'antiquites', name: 'Secrétaire Louis-Philippe acajou', price: 680, condition: 'Bon état', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=450&fit=crop', badge: 'Rare' },
  { id: 8, category: 'meubles', name: 'Lit 160x200 avec sommier et matelas', price: 340, condition: 'Très bon état', image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&h=450&fit=crop', badge: 'Nouveauté' },
  { id: 9, category: 'decoration', name: 'Tapis persan fait main 200x300', price: 240, condition: 'Bon état', image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=450&fit=crop', badge: null },
];
