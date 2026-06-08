"use client";

import { Heart, Target, Eye, CheckCircle } from "lucide-react";

const values = [
  "Vocación y amor por los animales",
  "Ética médica y transparencia",
  "Innovación tecnológica continua",
  "Atención centrada en el bienestar",
  "Responsabilidad con el cliente",
  "Equipo humano comprometido",
];

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Story */}
          <div>
            <div className="section-badge mb-4">
              <Heart size={14} />
              Nuestra Historia
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "var(--font-poppins)" }}>
              Una historia de{" "}
              <span className="text-gradient">amor</span>{" "}
              y vocación
            </h2>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                <strong className="text-gray-900">PHARMAVET nació en el año 2014</strong> en el corazón de San Borja, Lima, con una misión clara: brindar atención veterinaria de alta calidad que combine experiencia médica, tecnología de punta y un amor genuino por los animales.
              </p>
              <p>
                Todo comenzó cuando la Dra. Carla Mendoza Vega, médico veterinaria egresada de la UNMSM con especialización en Lima y Madrid, decidió plasmar su sueño: crear un espacio donde las mascotas fueran tratadas con la misma seriedad y cariño que un paciente humano.
              </p>
              <p>
                Hoy, más de <strong className="text-[#0D5C91]">5,000 mascotas</strong> han pasado por nuestras instalaciones, y somos reconocidos como una de las clínicas veterinarias más confiables del distrito. Cada historia de recuperación, cada cola que vuelve a moverse, es nuestro mayor premio.
              </p>
              <p>
                <em className="text-[#0D5C91] font-medium">
                  "Más que pacientes, son parte de tu hogar. Y por eso los cuidamos como si fueran el nuestro."
                </em>
              </p>
            </div>

            {/* Values */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {values.map((v) => (
                <div key={v} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-[#16C5C5] shrink-0" />
                  {v}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Mission, Vision, Values cards */}
          <div className="space-y-6">
            {[
              {
                icon: Target,
                title: "Misión",
                color: "bg-pharmavet",
                textColor: "text-white",
                descColor: "text-white/80",
                desc: "Brindar atención médica veterinaria integral de la más alta calidad, combinando tecnología avanzada con calidez humana, para garantizar el bienestar, la salud y la felicidad de cada mascota que llega a nuestras manos.",
              },
              {
                icon: Eye,
                title: "Visión",
                color: "bg-white",
                textColor: "text-gray-900",
                descColor: "text-gray-600",
                desc: "Ser la clínica veterinaria de referencia en Lima, reconocida por la excelencia médica, la innovación tecnológica y la atención humanizada que transforma la vida de las mascotas y sus familias.",
              },
              {
                icon: Heart,
                title: "Valores",
                color: "bg-white",
                textColor: "text-gray-900",
                descColor: "text-gray-600",
                desc: "Amor por los animales · Ética profesional · Compromiso · Innovación · Transparencia · Trabajo en equipo · Empatía con el cliente",
              },
            ].map(({ icon: Icon, title, color, textColor, descColor, desc }) => (
              <div
                key={title}
                className={`${color} rounded-3xl p-8 card-hover shadow-sm border border-gray-100`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${color === "bg-pharmavet" ? "bg-white/20" : "bg-blue-50"}`}>
                    <Icon size={22} className={color === "bg-pharmavet" ? "text-white" : "text-[#0D5C91]"} />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold mb-2 ${textColor}`} style={{ fontFamily: "var(--font-poppins)" }}>
                      {title}
                    </h3>
                    <p className={`${descColor} text-sm leading-relaxed`}>{desc}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Team highlight */}
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-[#FFB84D]/10 border border-[#FFB84D]/30">
              <div className="text-4xl">👩‍⚕️</div>
              <div>
                <p className="font-semibold text-gray-900">Dra. Carla Mendoza Vega</p>
                <p className="text-sm text-gray-500">Directora Médica · MVZ, Esp. Medicina Interna</p>
                <div className="flex gap-1 mt-1">
                  {[1,2,3,4,5].map((s) => (
                    <span key={s} className="text-[#FFB84D] text-sm">★</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
