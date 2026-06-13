'use client';

import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { REVIEWS } from '@/lib/data';

export function ReviewsSection() {
  return (
    <section className="py-24 bg-[#f0f1f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className="tag mb-4 inline-flex">Avis clients</span>
          <h2 className="section-title mb-4">Ce que disent nos clients</h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex">
              {[...Array(4)].map((_, i) => (
                <Star key={i} size={22} className="text-[#5cb85c] fill-[#5cb85c]" />
              ))}
              <Star size={22} className="text-[#5cb85c]/30 fill-[#5cb85c]/20" />
            </div>
            <span className="text-2xl font-black text-[#2c2f31]" style={{ fontFamily: 'Playfair Display, serif' }}>4,0</span>
            <span className="text-gray-500">/ 5 sur Google · 500+ avis</span>
          </div>
          <p className="section-subtitle mx-auto">Rejoignez les centaines de clients satisfaits qui nous font confiance depuis plus de 35 ans.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: (i % 3) * 0.07, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.18 } }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-[#5cb85c] rounded-full flex items-center justify-center text-white text-sm font-black shrink-0">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-[#2c2f31] text-sm">{review.name}</p>
                    <p className="text-xs text-gray-400">{review.date}</p>
                  </div>
                </div>
                <Quote size={20} className="text-[#5cb85c]/30 shrink-0" />
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14}
                    className={j < review.rating ? 'text-[#5cb85c] fill-[#5cb85c]' : 'text-gray-200 fill-gray-200'} />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <a href="https://www.google.com/maps/place/Open+Troc" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[#5cb85c] text-[#5cb85c] px-6 py-3 rounded-full font-bold text-sm hover:bg-[#5cb85c] hover:text-white transition-all hover:-translate-y-0.5">
            Voir tous les avis sur Google <Star size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
