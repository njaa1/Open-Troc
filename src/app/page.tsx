import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { getProducts } from '@/lib/airtable';

export const metadata: Metadata = {
  title: 'Open Troc La Trinité | Dépôt-Vente Meubles & Objets d\'Occasion',
  description:
    'Open Troc à La Trinité (06340) : achat, vente et dépôt-vente de meubles, décoration, électroménager d\'occasion. 4/5 sur Google (500+ avis). Appelez le 04 93 27 96 34.',
};

export default async function HomePage() {
  const products = await getProducts();
  return (
    <>
      <HeroSection />
      <ScrollReveal />
      <FeaturesSection />
      <GallerySection products={products} />
      <ReviewsSection />
      <CtaBanner />
    </>
  );
}
