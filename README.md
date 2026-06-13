# Open Troc – Site Web Officiel

Site web professionnel pour **Open Troc La Trinité**, spécialiste du dépôt-vente de meubles et objets d'occasion dans les Alpes-Maritimes.

## 🚀 Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm run dev

# 3. Build production
npm run build
npm start
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## 📁 Architecture

```
src/
├── app/
│   ├── layout.tsx          # Layout root + metadata + Schema.org
│   ├── page.tsx            # Page d'accueil
│   ├── globals.css         # Styles globaux + design tokens
│   ├── sitemap.ts          # Sitemap XML automatique
│   ├── robots.ts           # robots.txt
│   ├── not-found.tsx       # Page 404
│   ├── products/
│   │   ├── page.tsx        # Page produits (SSR)
│   │   └── ProductsClient.tsx  # Filtres & recherche (client)
│   ├── depot-vente/
│   │   └── page.tsx        # Comment ça marche + FAQ
│   ├── about/
│   │   └── page.tsx        # Histoire & valeurs
│   └── contact/
│       ├── page.tsx        # Horaires, carte, formulaire
│       └── ContactForm.tsx # Formulaire (client)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Navigation responsive + sticky
│   │   └── Footer.tsx      # Footer complet
│   ├── sections/
│   │   ├── HeroSection.tsx   # Hero avec stats
│   │   ├── FeaturesSection.tsx  # Avantages
│   │   ├── GallerySection.tsx   # Galerie produits
│   │   ├── ReviewsSection.tsx   # Avis clients
│   │   └── CtaBanner.tsx        # CTA final
│   └── ui/
│       └── ScrollReveal.tsx     # Animations au scroll
└── lib/
    └── data.ts             # Données (produits, avis, horaires...)
```

## 🎨 Design System

| Token | Valeur |
|-------|--------|
| Couleur principale | `#1a2744` (bleu marine profond) |
| Couleur accent | `#c9a84c` (doré) |
| Police titres | Playfair Display (serif élégant) |
| Police corps | DM Sans (lisibilité optimale) |

## 📍 SEO Local

Mots-clés ciblés :
- dépôt vente La Trinité
- meubles occasion Nice
- achat vente meubles Alpes-Maritimes
- dépôt vente 06 / 06340
- meubles seconde main Nice

Inclus :
- ✅ Schema.org LocalBusiness
- ✅ Open Graph complet
- ✅ Sitemap XML
- ✅ robots.txt
- ✅ Balises meta optimisées par page
- ✅ Données structurées (avis, adresse, horaires, téléphone)

## 🌐 Déploiement Vercel (recommandé)

```bash
npm i -g vercel
vercel
```

Ou connectez votre repo GitHub à [vercel.com](https://vercel.com) pour un déploiement automatique.

## ⚙️ Variables d'environnement

Pour activer le formulaire de contact en production, créez un `.env.local` :

```env
NEXT_PUBLIC_SITE_URL=https://www.open-troc-latrinite.fr
# Ajoutez votre service email (Resend, SendGrid, etc.)
RESEND_API_KEY=your_key_here
```

## 📞 Infos entreprise

- **Nom** : Open Troc
- **Adresse** : 4 Boulevard de l'Oli, 06340 La Trinité
- **Tél** : 04 93 27 96 34
- **Note Google** : 4,0/5 (453 avis)
