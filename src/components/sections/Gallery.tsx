"use client";

import { useState } from "react";
import { X, Images } from "lucide-react";

const categories = ["Todos", "Pacientes", "Spa", "Consultas", "Instalaciones", "Antes y Después"];

const galleryItems = [
  { cat: "Pacientes", emoji: "🐕", title: "Max después de su cirugía", size: "tall", bg: "from-amber-100 to-orange-100" },
  { cat: "Spa", emoji: "🐩", title: "Luna lista para salir", size: "normal", bg: "from-pink-100 to-rose-100" },
  { cat: "Consultas", emoji: "👩‍⚕️", title: "Consulta de rutina", size: "normal", bg: "from-blue-100 to-cyan-100" },
  { cat: "Instalaciones", emoji: "🏥", title: "Recepción Pharmavet", size: "wide", bg: "from-teal-100 to-green-100" },
  { cat: "Antes y Después", emoji: "✨", title: "Grooming transformación", size: "normal", bg: "from-violet-100 to-purple-100" },
  { cat: "Pacientes", emoji: "🐈", title: "Simba recuperado", size: "tall", bg: "from-yellow-100 to-amber-100" },
  { cat: "Spa", emoji: "🛁", title: "Sesión de aromaterapia", size: "normal", bg: "from-emerald-100 to-teal-100" },
  { cat: "Consultas", emoji: "💉", title: "Vacunación preventiva", size: "normal", bg: "from-sky-100 to-blue-100" },
  { cat: "Instalaciones", emoji: "🔬", title: "Laboratorio clínico", size: "normal", bg: "from-indigo-100 to-blue-100" },
  { cat: "Pacientes", emoji: "🐾", title: "Familia feliz", size: "wide", bg: "from-orange-100 to-red-100" },
  { cat: "Antes y Después", emoji: "🐕‍🦺", title: "Deslanado completo", size: "normal", bg: "from-lime-100 to-green-100" },
  { cat: "Spa", emoji: "✂️", title: "Corte de pelo Poodle", size: "normal", bg: "from-fuchsia-100 to-pink-100" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [lightbox, setLightbox] = useState<null | typeof galleryItems[0]>(null);

  const filtered = activeCategory === "Todos"
    ? galleryItems
    : galleryItems.filter((item) => item.cat === activeCategory);

  return (
    <section id="galeria" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="section-badge mb-4 mx-auto w-fit">
            <Images size={14} />
            Galería
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: "var(--font-poppins)" }}>
            Momentos que{" "}
            <span className="text-gradient">nos llenan de orgullo</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Cada foto cuenta una historia de recuperación, cuidado y amor.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[#0D5C91] text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {filtered.map((item, i) => (
            <div
              key={i}
              className={`card-hover break-inside-avoid rounded-2xl overflow-hidden cursor-pointer bg-gradient-to-br ${item.bg} border border-white shadow-sm`}
              onClick={() => setLightbox(item)}
            >
              <div
                className={`flex flex-col items-center justify-center p-6 ${
                  item.size === "tall" ? "h-64" : item.size === "wide" ? "h-36" : "h-48"
                }`}
              >
                <span className="text-5xl mb-3">{item.emoji}</span>
                <p className="text-xs text-center text-gray-600 font-medium">{item.title}</p>
                <span className="mt-2 text-xs px-2 py-0.5 bg-white/60 rounded-full text-gray-500">
                  {item.cat}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox && (
          <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <div
              className={`bg-gradient-to-br ${lightbox.bg} rounded-3xl p-12 max-w-sm w-full text-center relative`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-gray-600 hover:bg-white"
              >
                <X size={16} />
              </button>
              <div className="text-8xl mb-4">{lightbox.emoji}</div>
              <h3 className="font-bold text-gray-900 text-xl mb-2">{lightbox.title}</h3>
              <span className="text-sm px-3 py-1 bg-white/60 rounded-full text-gray-600">
                {lightbox.cat}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
