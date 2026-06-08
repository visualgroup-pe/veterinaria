"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "María Fernanda López",
    district: "San Borja",
    pet: "Luna – Golden Retriever, 3 años",
    petEmoji: "🐕",
    rating: 5,
    text: "Desde que llevamos a Luna a Pharmavet, siempre recibimos una atención excelente. Los veterinarios son muy profesionales y se nota que aman su trabajo. Luna ya no tiene miedo de ir al veterinario, ¡al contrario, entra corriendo!",
    avatar: "MF",
  },
  {
    name: "Carlos Alberto Quispe",
    district: "Surco",
    pet: "Milo – Beagle, 5 años",
    petEmoji: "🐕",
    rating: 5,
    text: "El Plan Activo fue la mejor inversión para Milo. Antes gastaba una fortuna en consultas individuales, ahora tenemos todo incluido y Milo está más sano que nunca. Recomiendo Pharmavet a todos mis amigos.",
    avatar: "CQ",
  },
  {
    name: "Daniela Morales Castro",
    district: "La Molina",
    pet: "Simba – Persa, 2 años",
    petEmoji: "🐈",
    rating: 5,
    text: "El consultorio felino es una maravilla. Simba es muy estresado con los veterinarios, pero en Pharmavet tienen un ambiente especial para gatos y los veterinarios saben exactamente cómo manejarlo. ¡Son increíbles!",
    avatar: "DM",
  },
  {
    name: "Roberto Vásquez Linares",
    district: "Miraflores",
    pet: "Max – Labrador, 7 años",
    petEmoji: "🐕",
    rating: 5,
    text: "Max tiene artritis y necesita cuidados especiales. El programa de medicina geriátrica de Pharmavet ha mejorado enormemente su calidad de vida. La Dra. Mendoza es extraordinaria, explica todo con paciencia.",
    avatar: "RV",
  },
  {
    name: "Patricia Huamán Silva",
    district: "San Isidro",
    pet: "Bella – Poodle, 4 años",
    petEmoji: "🐩",
    rating: 5,
    text: "El spa de Pharmavet es de otro nivel. Bella sale oliendo increíble y con su pelito perfecto. Los groomers son muy cuidadosos y cariñosos. Ya no llevaría a mi perrita a ningún otro lado.",
    avatar: "PH",
  },
  {
    name: "Andrés Soto Paredes",
    district: "San Borja",
    pet: "Nala – Shih Tzu, 6 años",
    petEmoji: "🐕",
    rating: 5,
    text: "Tuve una emergencia con Nala un sábado y Pharmavet la atendió de inmediato. El equipamiento es de primer nivel y el trato fue extraordinario. Gracias a ellos, Nala está completamente recuperada.",
    avatar: "AS",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visible = [
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <section id="testimonios" className="py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-badge mb-4">
            <Star size={14} />
            Testimonios
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: "var(--font-poppins)" }}>
            Familias que{" "}
            <span className="text-gradient">confían en nosotros</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Más de 5,000 familias limeñas ya forman parte de la familia Pharmavet.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {visible.map((t, i) => (
            <div
              key={t.name}
              className={`bg-white rounded-3xl p-8 shadow-sm border border-gray-100 transition-all duration-500 ${
                i === 0 ? "scale-100" : "scale-95 opacity-80"
              }`}
            >
              {/* Quote */}
              <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
                <Quote size={18} className="text-[#0D5C91]" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={14} className="text-[#FFB84D] fill-[#FFB84D]" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6 text-sm italic">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-4 border-t border-gray-100 pt-5">
                <div className="w-12 h-12 rounded-full bg-pharmavet flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.district}</p>
                  <p className="text-[#0D5C91] text-xs mt-0.5">
                    {t.petEmoji} {t.pet}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-11 h-11 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0D5C91] hover:text-[#0D5C91] transition-colors"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? "w-8 bg-[#0D5C91]" : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-11 h-11 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#0D5C91] hover:text-[#0D5C91] transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Overall rating */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex gap-1">
            {[1,2,3,4,5].map((s) => (
              <Star key={s} size={24} className="text-[#FFB84D] fill-[#FFB84D]" />
            ))}
          </div>
          <p className="text-gray-700 font-semibold">
            <span className="text-3xl font-bold text-[#0D5C91]">4.9</span>
            {" "}/5 — Basado en más de 800 reseñas verificadas
          </p>
        </div>
      </div>
    </section>
  );
}
