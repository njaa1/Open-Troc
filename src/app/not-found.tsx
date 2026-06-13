import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
      <div className="text-center px-4">
        <p className="text-8xl font-bold text-[#2c2f31]/10 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>404</p>
        <h1 className="text-3xl font-bold text-[#2c2f31] mb-3">Page introuvable</h1>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto">Cette page n'existe pas ou a été déplacée. Retournez à l'accueil.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            <Home size={18} /> Retour à l'accueil
          </Link>
          <Link href="/contact" className="btn-secondary">
            <ArrowLeft size={18} /> Nous contacter
          </Link>
        </div>
      </div>
    </div>
  );
}
