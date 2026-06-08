"use client";

import { Stethoscope, Zap, Heart, Droplets, Pill, Shield, Clock, Star } from "lucide-react";

const reasons = [
  {
    icon: Stethoscope,
    title: "Médicos Especializados",
    description: "Equipo de veterinarios con especialización en medicina interna, cirugía y dermatología felina.",
    color: "from-[#0D5C91] to-[#1a7ab8]",
    light: "bg-blue-50",
    iconColor: "text-[#0D5C91]",
  },
  {
    icon: Zap,
    title: "Equipamiento Moderno",
    description: "Contamos con ecógrafo digital, rayos X, laboratorio propio y equipo de anestesia monitoreada.",
    color: "from-[#16C5C5] to-[#1ad6d6]",
    light: "bg-teal-50",
    iconColor: "text-[#16C5C5]",
  },
  {
    icon: Heart,
    title: "Atención Personalizada",
    description: "Cada mascota recibe un plan de salud individualizado. Conocemos a tus hijos peludos por nombre.",
    color: "from-[#e85d8a] to-[#f0739f]",
    light: "bg-pink-50",
    iconColor: "text-pink-500",
  },
  {
    icon: Droplets,
    title: "Baños Especializados",
    description: "Servicios de spa y grooming con productos dermatológicos, aromaterapia y corte profesional.",
    color: "from-[#8b5cf6] to-[#a78bfa]",
    light: "bg-violet-50",
    iconColor: "text-violet-500",
  },
  {
    icon: Pill,
    title: "Farmacia Veterinaria",
    description: "Farmacia propia con medicamentos originales, vitaminas y suplementos nutritivos para tu mascota.",
    color: "from-[#f59e0b] to-[#fbbf24]",
    light: "bg-amber-50",
    iconColor: "text-amber-500",
  },
  {
    icon: Shield,
    title: "Planes Preventivos",
    description: "Programas anuales de vacunación, desparasitación y chequeos para mantener a tu mascota protegida.",
    color: "from-[#10b981] to-[#34d399]",
    light: "bg-emerald-50",
    iconColor: "text-emerald-500",
  },
];

export default function WhyPharmavet() {
  return (
    <section id="por-que" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-badge mb-4">
            <Star size={14} />
            ¿Por qué elegirnos?
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: "var(--font-poppins)" }}>
            La diferencia{" "}
            <span className="text-gradient">PHARMAVET</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Combinamos experiencia médica, tecnología de punta y un amor genuino por los animales para ofrecer el mejor cuidado veterinario de Lima.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map(({ icon: Icon, title, description, color, light, iconColor }, i) => (
            <div
              key={title}
              className="card-hover group bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:border-transparent"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl ${light} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <Icon size={26} className={iconColor} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
                {title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                {description}
              </p>
              <div className={`mt-6 h-1 rounded-full bg-gradient-to-r ${color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
            </div>
          ))}
        </div>

        {/* Bottom trust bar */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { value: "+5,000", label: "Mascotas atendidas" },
            { value: "10+", label: "Años de experiencia" },
            { value: "8", label: "Veterinarios especialistas" },
            { value: "98%", label: "Satisfacción garantizada" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center p-6 rounded-2xl bg-gray-soft">
              <p className="text-3xl font-bold text-gradient mb-1" style={{ fontFamily: "var(--font-poppins)" }}>
                {value}
              </p>
              <p className="text-gray-500 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
