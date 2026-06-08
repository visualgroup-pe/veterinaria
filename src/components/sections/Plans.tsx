"use client";

import { useState } from "react";
import { Check, Star, Zap, Crown, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Plan Cachorro",
    icon: "🐶",
    subtitle: "Para mascotas de 2 meses a 1 año",
    price: "S/ 189",
    period: "/ 6 meses",
    color: "border-gray-200",
    headerBg: "bg-gray-50",
    headerText: "text-gray-900",
    ctaBg: "bg-gray-900 text-white hover:bg-gray-800",
    badge: null,
    IconEl: Star,
    features: [
      "Vacunación completa del cachorro",
      "3 desparasitaciones internas",
      "Desparasitación externa mensual",
      "2 controles de crecimiento",
      "Plan nutricional personalizado",
      "Microchipado (opcional)",
      "10% descuento en grooming",
      "Cartilla de vacunación digital",
    ],
  },
  {
    name: "Plan Activo",
    icon: "⚡",
    subtitle: "Para mascotas adultas saludables",
    price: "S/ 299",
    period: "/ año",
    color: "border-[#0D5C91]",
    headerBg: "bg-pharmavet",
    headerText: "text-white",
    ctaBg: "bg-[#FFB84D] text-[#0a2540] hover:bg-[#ffa520]",
    badge: "Más Elegido",
    IconEl: Zap,
    features: [
      "2 chequeos anuales completos",
      "Vacunación anual completa",
      "2 desparasitaciones anuales",
      "Limpieza dental básica",
      "Análisis de sangre anual",
      "20% descuento en grooming",
      "Prioridad media en citas",
      "Acceso a teleconsulta",
      "Descuento 15% en medicamentos",
    ],
  },
  {
    name: "Plan Premium",
    icon: "👑",
    subtitle: "El mejor cuidado para tu mejor amigo",
    price: "S/ 499",
    period: "/ año",
    color: "border-[#FFB84D]",
    headerBg: "bg-gradient-to-br from-[#1a1a2e] to-[#0D5C91]",
    headerText: "text-white",
    ctaBg: "bg-[#FFB84D] text-[#0a2540] hover:bg-[#ffa520]",
    badge: "Premium",
    IconEl: Crown,
    features: [
      "4 chequeos anuales completos",
      "Vacunación premium importada",
      "Desparasitaciones ilimitadas",
      "Limpieza dental profesional",
      "Perfil bioquímico completo",
      "Radiografía o ecografía incluida",
      "30% descuento en grooming",
      "Prioridad máxima en citas",
      "Teleconsulta ilimitada",
      "Descuento 25% en medicamentos",
      "Perfil digital del paciente",
      "Programa Club Pharmavet VIP",
    ],
  },
];

export default function Plans() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="planes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-badge mb-4">
            <Crown size={14} />
            Planes Preventivos
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: "var(--font-poppins)" }}>
            Invierte en la salud de{" "}
            <span className="text-gradient">tu mascota</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Nuestros planes preventivos están diseñados para mantener a tu mascota sana todo el año, ahorrando hasta el 40% vs. servicios individuales.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {plans.map(({ name, icon, subtitle, price, period, color, headerBg, headerText, ctaBg, badge, IconEl, features }) => (
            <div
              key={name}
              className={`rounded-3xl overflow-hidden border-2 ${color} shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${badge === "Más Elegido" ? "lg:scale-105 shadow-xl" : ""}`}
            >
              {/* Header */}
              <div className={`${headerBg} p-8`}>
                {badge && (
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFB84D] text-[#0a2540] text-xs font-bold mb-4">
                    <Star size={11} />
                    {badge}
                  </div>
                )}
                <div className="text-4xl mb-3">{icon}</div>
                <h3 className={`text-2xl font-bold ${headerText} mb-1`} style={{ fontFamily: "var(--font-poppins)" }}>
                  {name}
                </h3>
                <p className={`${headerText === "text-white" ? "text-white/70" : "text-gray-500"} text-sm mb-6`}>
                  {subtitle}
                </p>
                <div className="flex items-end gap-1">
                  <span className={`text-4xl font-bold ${headerText}`}>{price}</span>
                  <span className={`${headerText === "text-white" ? "text-white/60" : "text-gray-400"} mb-1 text-sm`}>{period}</span>
                </div>
              </div>

              {/* Features */}
              <div className="p-8 bg-white">
                <ul className="space-y-3 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-gray-600">
                      <Check size={16} className="text-[#16C5C5] mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className={`flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold transition-all hover:-translate-y-0.5 ${ctaBg}`}
                >
                  Contratar Plan
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { emoji: "🔒", text: "Sin permanencia mínima" },
            { emoji: "💳", text: "Hasta 12 cuotas sin interés" },
            { emoji: "🔄", text: "Renovación automática opcional" },
            { emoji: "📞", text: "Cancelación en cualquier momento" },
          ].map(({ emoji, text }) => (
            <div key={text} className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50">
              <span className="text-2xl">{emoji}</span>
              <span className="text-sm text-gray-600 font-medium">{text}</span>
            </div>
          ))}
        </div>

        {/* Club Pharmavet */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#0a1628] to-[#0D5C91] p-10 text-white text-center">
          <div className="text-4xl mb-4">⭐</div>
          <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
            Club Pharmavet – Programa de Fidelización
          </h3>
          <p className="text-white/70 mb-6 max-w-xl mx-auto">
            Acumula puntos con cada visita y canjéalos por servicios gratis, descuentos exclusivos y sorpresas para tu mascota. Únete gratis con cualquier plan.
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#FFB84D] text-[#0a2540] rounded-2xl font-bold hover:bg-[#ffa520] transition-colors"
          >
            Unirme al Club
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
