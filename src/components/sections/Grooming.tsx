"use client";

import { Sparkles, Droplets, Bug, Star, Scissors, Wind, Ear, Hand, Heart } from "lucide-react";

const groomingServices = [
  {
    icon: Droplets,
    title: "Baño Tradicional",
    desc: "Baño completo con shampoo y acondicionador premium, secado y cepillado.",
    price: "Desde S/ 35",
    tag: "Más popular",
    tagColor: "bg-blue-100 text-blue-700",
    emoji: "🛁",
    benefits: ["Shampoo premium", "Secado profesional", "Perfume incluido"],
  },
  {
    icon: Heart,
    title: "Baño Medicado",
    desc: "Indicado para problemas dermatológicos, alergias o pieles sensibles con prescripción médica.",
    price: "Desde S/ 60",
    tag: "Recomendado",
    tagColor: "bg-rose-100 text-rose-700",
    emoji: "💊",
    benefits: ["Shampoo dermatológico", "Productos certificados", "Seguimiento médico"],
  },
  {
    icon: Star,
    title: "Baño Dermatológico",
    desc: "Tratamiento intensivo para pieles secas, eccemas y problemas de capa.",
    price: "Desde S/ 75",
    tag: "Especializado",
    tagColor: "bg-violet-100 text-violet-700",
    emoji: "✨",
    benefits: ["Tratamiento intensivo", "Hidratación profunda", "Sin parabenos"],
  },
  {
    icon: Bug,
    title: "Baño Antipulgas",
    desc: "Eliminación efectiva de pulgas, garrapatas y ácaros con productos seguros.",
    price: "Desde S/ 55",
    tag: "Protección",
    tagColor: "bg-green-100 text-green-700",
    emoji: "🛡️",
    benefits: ["Elimina pulgas y garrapatas", "Efecto residual", "100% seguro"],
  },
  {
    icon: Sparkles,
    title: "Baño Premium Aromaterapia",
    desc: "Experiencia SPA completa con aceites esenciales, masaje relajante y acabado de lujo.",
    price: "Desde S/ 90",
    tag: "Premium",
    tagColor: "bg-amber-100 text-amber-700",
    emoji: "💆",
    benefits: ["Aromaterapia relajante", "Masaje corporal", "Brillo extremo de pelaje"],
  },
  {
    icon: Scissors,
    title: "Corte de Pelo",
    desc: "Corte y estilizado según la raza, estándar de belleza o preferencia del dueño.",
    price: "Desde S/ 45",
    tag: "Estilismo",
    tagColor: "bg-cyan-100 text-cyan-700",
    emoji: "✂️",
    benefits: ["Por raza o personalizado", "Groomer certificado", "Presentación final"],
  },
  {
    icon: Wind,
    title: "Deslanado",
    desc: "Eliminación del pelo de subpelo para razas de doble capa. Reduce la caída en casa.",
    price: "Desde S/ 80",
    tag: "Razas doble capa",
    tagColor: "bg-teal-100 text-teal-700",
    emoji: "🐕",
    benefits: ["Reduce caída 70%", "Sin rasuradora", "Herramientas especiales"],
  },
  {
    icon: Ear,
    title: "Limpieza de Oídos",
    desc: "Limpieza suave y segura del canal auditivo para prevenir infecciones.",
    price: "S/ 20",
    tag: "Preventivo",
    tagColor: "bg-indigo-100 text-indigo-700",
    emoji: "👂",
    benefits: ["Previene otitis", "Productos suaves", "Incluido en grooming"],
  },
  {
    icon: Hand,
    title: "Corte de Uñas",
    desc: "Corte y limado de uñas para la comodidad y salud articular de tu mascota.",
    price: "S/ 15",
    tag: "Bienestar",
    tagColor: "bg-orange-100 text-orange-700",
    emoji: "🐾",
    benefits: ["Evita lesiones", "Técnica segura", "Lima de acabado"],
  },
  {
    icon: Sparkles,
    title: "Perfumería Canina",
    desc: "Fragancias especialmente formuladas para mascotas, hipoalergénicas y duraderas.",
    price: "S/ 15",
    tag: "Finishing",
    tagColor: "bg-pink-100 text-pink-700",
    emoji: "🌸",
    benefits: ["Hipoalergénico", "Dura 5-7 días", "Múltiples fragancias"],
  },
];

export default function Grooming() {
  return (
    <section id="grooming" className="py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-badge mb-4">
            <Sparkles size={14} />
            Spa & Grooming
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: "var(--font-poppins)" }}>
            El spa que tu mascota{" "}
            <span className="text-gradient">merece</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Nuestro equipo de groomers certificados cuida cada detalle para que tu mascota luzca y se sienta increíble.
          </p>
        </div>

        {/* Featured top banner */}
        <div className="mb-12 rounded-3xl overflow-hidden bg-pharmavet p-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-white">
            <p className="text-[#FFB84D] font-semibold text-sm uppercase tracking-widest mb-3">Experiencia Exclusiva</p>
            <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-poppins)" }}>
              Baño Premium Aromaterapia 💆
            </h3>
            <p className="text-white/80 mb-6 text-lg">
              Lleva a tu mascota a vivir una experiencia SPA única con aromaterapia, masaje relajante, baño con aceites esenciales y acabado profesional de lujo.
            </p>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFB84D] text-[#0a2540] rounded-xl font-bold hover:bg-[#ffa520] transition-colors"
            >
              Reservar Ahora
            </a>
          </div>
          <div className="text-8xl">🐩</div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {groomingServices.map(({ icon: Icon, title, desc, price, tag, tagColor, emoji, benefits }) => (
            <div
              key={title}
              className="card-hover bg-white rounded-3xl p-6 border border-gray-100 shadow-sm group"
            >
              <div className="text-4xl mb-4">{emoji}</div>
              <div className={`inline-block text-xs font-semibold px-2 py-1 rounded-lg ${tagColor} mb-3`}>
                {tag}
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-sm" style={{ fontFamily: "var(--font-poppins)" }}>
                {title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-4">{desc}</p>

              <ul className="space-y-1 mb-4">
                {benefits.map((b) => (
                  <li key={b} className="text-xs text-gray-500 flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-[#16C5C5]" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                <p className="font-bold text-[#0D5C91]">{price}</p>
                <a
                  href="#contacto"
                  className="text-xs text-gray-400 hover:text-[#0D5C91] transition-colors font-medium"
                >
                  Reservar →
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            * Los precios son referenciales y pueden variar según el tamaño y raza de la mascota.{" "}
            <a href="#contacto" className="text-[#0D5C91] font-medium hover:underline">
              Consulta tu precio exacto aquí.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
