import type { Metadata } from 'next';
import { ProductsClient } from './ProductsClient';
import { getProducts } from '@/lib/airtable';

export const metadata: Metadata = {
  title: 'Nos Produits – Meubles & Objets d\'Occasion',
  description:
    'Parcourez notre large sélection de meubles, décoration, électroménager et antiquités d\'occasion. Nouvelles arrivées chaque semaine à La Trinité (06).',
  keywords: ['meubles occasion La Trinité', 'décoration occasion Nice', 'antiquités Alpes-Maritimes', 'électroménager occasion 06'],
};

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductsClient products={products} />;
}
