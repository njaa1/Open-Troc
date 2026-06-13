'use client';

import { useState } from 'react';
import { Send, CheckCircle, Camera, X } from 'lucide-react';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const handlePhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length + photos.length > 5) {
      alert('Maximum 5 photos');
      return;
    }
    const newPreviews = files.map((f) => URL.createObjectURL(f));
    setPhotos((prev) => [...prev, ...files]);
    setPreviews((prev) => [...prev, ...newPreviews]);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
          <CheckCircle size={32} className="text-[#5cb85c]" />
        </div>
        <h3 className="text-xl font-black text-[#2c2f31] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
          Message envoyé !
        </h3>
        <p className="text-gray-500">Nous vous répondrons dans les 24 heures.</p>
        <button
          onClick={() => { setSubmitted(false); setPhotos([]); setPreviews([]); }}
          className="mt-6 text-[#5cb85c] hover:text-[#3d8b3d] text-sm font-bold transition-colors"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form
      action="https://formsubmit.co/Contact.opentroc@gmail.com"
      method="POST"
      encType="multipart/form-data"
      onSubmit={() => setTimeout(() => setSubmitted(true), 500)}
    >
      {/* FormSubmit config */}
      <input type="hidden" name="_subject" value="Demande d'estimation - Open Troc La Trinité" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value="https://open-troc.vercel.app/contact" />

      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">Nom complet *</label>
            <input type="text" name="name" required placeholder="Jean Dupont"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5cb85c] focus:ring-2 focus:ring-[#5cb85c]/10 transition" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">Téléphone</label>
            <input type="tel" name="phone" placeholder="06 XX XX XX XX"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5cb85c] focus:ring-2 focus:ring-[#5cb85c]/10 transition" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1.5">Email *</label>
          <input type="email" name="email" required placeholder="votre@email.fr"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5cb85c] focus:ring-2 focus:ring-[#5cb85c]/10 transition" />
        </div>

        {/* Sujet fixe affiché visuellement */}
        <input type="hidden" name="subject" value="Demande d'estimation" />
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1.5">Objet de la demande</label>
          <div className="flex items-center gap-3 w-full border border-[#5cb85c]/40 bg-[#5cb85c]/5 rounded-xl px-4 py-3">
            <span className="w-2 h-2 rounded-full bg-[#5cb85c] shrink-0" />
            <span className="text-sm font-semibold text-[#2c2f31]">Demande d&apos;estimation</span>
            <span className="ml-auto text-xs text-[#5cb85c] bg-[#5cb85c]/10 px-2 py-0.5 rounded-full font-bold">Sélectionné</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1.5">Message *</label>
          <textarea name="message" required rows={4}
            placeholder="Décrivez vos objets : type, état, dimensions approximatives..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5cb85c] focus:ring-2 focus:ring-[#5cb85c]/10 transition resize-none" />
        </div>

        {/* Photo upload */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1.5">
            Photos de vos objets <span className="text-gray-400 font-normal">(optionnel · max 5 photos)</span>
          </label>

          {/* Previews */}
          {previews.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-3">
              {previews.map((src, i) => (
                <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border-2 border-[#5cb85c]/30">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`photo ${i + 1}`} className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removePhoto(i)}
                    className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white">
                    <X size={10} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <label className="flex items-center justify-center gap-3 w-full border-2 border-dashed border-gray-200 hover:border-[#5cb85c] rounded-xl py-4 cursor-pointer transition-colors group">
            <Camera size={20} className="text-gray-400 group-hover:text-[#5cb85c] transition-colors" />
            <span className="text-sm text-gray-500 group-hover:text-[#5cb85c] transition-colors font-medium">
              {photos.length === 0 ? 'Ajouter des photos' : `${photos.length} photo(s) sélectionnée(s) · Ajouter encore`}
            </span>
            <input type="file" name="attachment" accept="image/*" multiple className="hidden"
              onChange={handlePhotos} />
          </label>
          <p className="text-xs text-gray-400 mt-2">
            📸 Aidez-nous à estimer vos objets en ajoutant des photos directement ici.
          </p>
        </div>

        <button type="submit"
          className="flex items-center justify-center gap-2 w-full bg-[#5cb85c] hover:bg-[#3d8b3d] text-white py-4 rounded-xl font-black transition-all">
          <Send size={18} />
          Envoyer le message
        </button>
      </div>
    </form>
  );
}
