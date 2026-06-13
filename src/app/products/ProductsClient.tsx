'use client';

import { useState, useMemo } from 'react';
import { Search, Phone, SlidersHorizontal, X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, COMPANY } from '@/lib/data';
import type { Product } from '@/lib/airtable';

export function ProductsClient({ products }: { products: Product[] }) {
  const PRODUCTS = products;
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [lightbox, setLightbox] = useState<{ product: Product; index: number } | null>(null);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (activeCategory !== 'all') list = list.filter((p) => p.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    return list;
  }, [search, activeCategory, sortBy, PRODUCTS]);

  const openLightbox = (product: Product, index: number) => setLightbox({ product, index });
  const closeLightbox = () => setLightbox(null);
  const prevProduct = () => {
    if (!lightbox) return;
    const newIndex = (lightbox.index - 1 + filtered.length) % filtered.length;
    setLightbox({ product: filtered[newIndex], index: newIndex });
  };
  const nextProduct = () => {
    if (!lightbox) return;
    const newIndex = (lightbox.index + 1) % filtered.length;
    setLightbox({ product: filtered[newIndex], index: newIndex });
  };

  return (
    <div className="pt-20">
      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
          >
            <X size={20} />
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prevProduct(); }}
            className="absolute left-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); nextProduct(); }}
            className="absolute right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
          >
            <ChevronRight size={22} />
          </button>

          {/* Content */}
          <div
            className="relative max-w-3xl w-full mx-auto flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative w-full rounded-2xl overflow-hidden" style={{ height: '70vh' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightbox.product.image}
                alt={lightbox.product.name}
                className="absolute inset-0 w-full h-full object-contain"
              />
              {lightbox.product.badge && (
                <div className="absolute top-4 left-4 bg-[#5cb85c] text-white text-xs font-black px-3 py-1 rounded-full">
                  {lightbox.product.badge}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-4 w-full flex items-center justify-between">
              <div>
                <p className="text-white font-bold text-lg">{lightbox.product.name}</p>
                <p className="text-white/60 text-sm">{lightbox.product.condition}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[#5cb85c] font-black text-2xl">{lightbox.product.price} €</span>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-2 bg-[#5cb85c] hover:bg-[#3d8b3d] text-white px-4 py-2 rounded-full text-sm font-bold transition-all"
                >
                  <Phone size={14} />
                  Appeler
                </a>
              </div>
            </div>

            {/* Counter */}
            <p className="text-white/40 text-xs">{lightbox.index + 1} / {filtered.length}</p>
          </div>
        </div>
      )}

      {/* Page hero */}
      <div className="bg-[#2c2f31] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center text-xs font-black tracking-widest uppercase text-[#5cb85c] border border-[#5cb85c]/40 bg-[#5cb85c]/10 px-3 py-1 rounded-full mb-4">Catalogue</span>
              <h1 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Playfair Display, serif' }}>Nos Produits</h1>
              <p className="text-white/60 mt-3 max-w-xl">{PRODUCTS.length}+ articles disponibles en magasin. Nouvelles arrivées chaque semaine.</p>
            </div>
            <a href={COMPANY.phoneHref}
              className="flex items-center gap-2 bg-[#5cb85c] hover:bg-[#3d8b3d] text-white px-6 py-3 rounded-full font-bold transition-all hover:-translate-y-0.5">
              <Phone size={16} />Renseignements
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un meuble, objet..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#5cb85c] focus:ring-2 focus:ring-[#5cb85c]/10" />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#2c2f31]">
                <X size={16} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-gray-400" />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-200 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-[#5cb85c] bg-white">
              <option value="default">Trier par : Défaut</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 mb-10">
          <button onClick={() => setActiveCategory('all')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${activeCategory === 'all' ? 'bg-[#5cb85c] text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#5cb85c] hover:text-[#5cb85c]'}`}>
            🏪 Tout voir
          </button>
          {CATEGORIES.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${activeCategory === cat.id ? 'bg-[#5cb85c] text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#5cb85c] hover:text-[#5cb85c]'}`}>
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        <p className="text-sm text-gray-500 mb-6">{filtered.length} article{filtered.length !== 1 ? 's' : ''} trouvé{filtered.length !== 1 ? 's' : ''}</p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-4xl mb-4">🔍</p>
            <h3 className="text-xl font-bold text-[#2c2f31] mb-2">Aucun résultat trouvé</h3>
            <p className="text-gray-500 mb-6">Essayez un autre mot-clé ou appelez-nous directement.</p>
            <a href={COMPANY.phoneHref} className="btn-primary"><Phone size={16} /> Appeler le magasin</a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product, index) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                {/* Image cliquable */}
                <div
                  className="relative h-56 overflow-hidden cursor-zoom-in"
                  onClick={() => openLightbox(product, index)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.image} alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                      <ZoomIn size={18} className="text-[#2c2f31]" />
                    </div>
                  </div>
                  {product.badge && (
                    <div className="absolute top-3 left-3 bg-[#5cb85c] text-white text-xs font-black px-3 py-1 rounded-full shadow">
                      {product.badge}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                    {CATEGORIES.find((c) => c.id === product.category)?.label}
                  </p>
                  <h3 className="font-bold text-[#2c2f31] mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-[#2c2f31]">{product.price} €</span>
                    <span className="text-xs text-green-600 bg-green-50 px-3 py-1 rounded-full font-medium">{product.condition}</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <a href={COMPANY.phoneHref}
                      className="flex items-center justify-center gap-2 w-full bg-[#5cb85c]/10 hover:bg-[#5cb85c] text-[#5cb85c] hover:text-white py-2.5 rounded-xl text-sm font-bold transition-all">
                      <Phone size={14} />Renseignements
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 bg-[#2c2f31] rounded-3xl p-10 text-center text-white">
          <h3 className="text-2xl font-black mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Vous ne trouvez pas ce que vous cherchez ?
          </h3>
          <p className="text-white/70 mb-6">Notre stock se renouvelle constamment. Appelez-nous !</p>
          <a href={COMPANY.phoneHref} className="btn-primary">
            <Phone size={16} /> Appeler le {COMPANY.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
