import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/airtable';

export function GallerySection({ products }: { products: Product[] }) {
  const featured = products.slice(0, 6);
  return (
    <section className="py-24 bg-[#2c2f31]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="inline-flex items-center text-xs font-black tracking-widest uppercase text-[#5cb85c] border border-[#5cb85c]/40 bg-[#5cb85c]/10 px-3 py-1 rounded-full mb-4">Nos meilleures trouvailles</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>Des pépites vous attendent</h2>
            <p className="text-white/55 max-w-lg">Chaque semaine, de nouveaux articles font leur entrée. Venez découvrir notre sélection unique.</p>
          </div>
          <Link href="/products" className="flex items-center gap-2 text-[#5cb85c] hover:text-[#78c878] font-bold transition-colors whitespace-nowrap group">
            Voir tous les produits
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {featured.map((product, i) => (
            <div key={product.id}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer reveal ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              style={{ animationDelay: `${i * 100}ms` }}>
              <div className={`relative ${i === 0 ? 'h-80 md:h-full min-h-[360px]' : 'h-52 md:h-56'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image} alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                {product.badge && (
                  <div className="absolute top-3 left-3 bg-[#5cb85c] text-white text-xs font-black px-3 py-1 rounded-full">
                    {product.badge}
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-bold text-sm leading-tight mb-1">{product.name}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#5cb85c] font-black text-lg">{product.price} €</span>
                    <span className="text-white/70 text-xs bg-white/10 px-2 py-1 rounded-full">{product.condition}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
