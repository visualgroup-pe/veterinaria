"use client";

import { useState } from "react";
import { Stethoscope, Syringe, Bug, FlaskConical, Scan, Zap, Scissors, AlertCircle, Calendar, Heart, Cat, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Consulta General",
    desc: "Evaluación clínica completa de tu mascota por nuestros veterinarios especializados.",
    benefits: ["Historial médico digital", "Examen físico completo", "Diagnóstico oportuno"],
    time: "30-45 min",
    color: "blue",
  },
  {
    icon: Syringe,
    title: "Vacunación",
    desc: "Calendario de vacunas personalizado según edad, raza y estilo de vida de tu mascota.",
    benefits: ["Vacunas nacionales e importadas", "Carnet digital", "Recordatorio automático"],
    time: "15-20 min",
    color: "teal",
  },
  {
    icon: Bug,
    title: "Desparasitación",
    desc: "Tratamiento preventivo y curativo contra parásitos internos y externos.",
    benefits: ["Parásitos internos y externos", "Productos certificados", "Seguimiento mensual"],
    time: "20 min",
    color: "green",
  },
  {
    icon: FlaskConical,
    title: "Laboratorio Clínico",
    desc: "Análisis de sangre, orina, heces y cultivos con resultados en el mismo día.",
    benefits: ["Resultados en el día", "Hematología y bioquímica", "Análisis parasitológico"],
    time: "2-4 horas",
    color: "violet",
  },
  {
    icon: Scan,
    title: "Ecografías",
    desc: "Diagnóstico por imagen con ecógrafo digital de alta resolución para evaluación interna.",
    benefits: ["Ecógrafo de última generación", "Sin dolor ni estrés", "Informe detallado"],
    time: "30-40 min",
    color: "cyan",
  },
  {
    icon: Zap,
    title: "Radiografías",
    desc: "Imágenes diagnósticas de huesos, tórax y abdomen con tecnología digital.",
    benefits: ["Rayos X digital", "Baja radiación", "Múltiples proyecciones"],
    time: "20-30 min",
    color: "amber",
  },
  {
    icon: Scissors,
    title: "Cirugías Programadas",
    desc: "Procedimientos quirúrgicos con anestesia monitoreada y protocolo de bioseguridad.",
    benefits: ["Anestesia monitoreada", "Cirujanos especializados", "Post-operatorio incluido"],
    time: "1-3 horas",
    color: "rose",
  },
  {
    icon: AlertCircle,
    title: "Emergencias Básicas",
    desc: "Atención rápida para urgencias veterinarias durante el horario de atención.",
    benefits: ["Atención prioritaria", "Estabilización inmediata", "Derivación a UCI si requiere"],
    time: "Inmediato",
    color: "red",
  },
  {
    icon: Calendar,
    title: "Control Preventivo",
    desc: "Chequeos regulares para detectar enfermedades en etapas tempranas.",
    benefits: ["Chequeo semestral", "Perfil geriátrico", "Plan de salud anual"],
    time: "45-60 min",
    color: "emerald",
  },
  {
    icon: Heart,
    title: "Medicina Geriátrica",
    desc: "Cuidado especializado para mascotas mayores con protocolos adaptados a su edad.",
    benefits: ["Perfil geriátrico completo", "Manejo del dolor", "Nutrición geriátrica"],
    time: "45-60 min",
    color: "pink",
  },
  {
    icon: Cat,
    title: "Medicina Felina",
    desc: "Consultorios adaptados y veterinarios especializados en la medicina de gatos.",
    benefits: ["Espacio felino exclusivo", "Veterinarios especializados", "Ambiente anti-estrés"],
    time: "30-45 min",
    color: "orange",
  },
  {
    icon: Stethoscope,
    title: "Dermatología",
    desc: "Diagnóstico y tratamiento de problemas de piel, pelo y alergias en mascotas.",
    benefits: ["Pruebas de alergia", "Tratamientos tópicos", "Seguimiento mensual"],
    time: "40-50 min",
    color: "indigo",
  },
];

const colorMap: Record<string, { bg: string; icon: string; border: string }> = {
  blue:    { bg: "bg-blue-50",    icon: "text-blue-500",    border: "border-blue-200" },
  teal:    { bg: "bg-teal-50",    icon: "text-teal-500",    border: "border-teal-200" },
  green:   { bg: "bg-green-50",   icon: "text-green-500",   border: "border-green-200" },
  violet:  { bg: "bg-violet-50",  icon: "text-violet-500",  border: "border-violet-200" },
  cyan:    { bg: "bg-cyan-50",    icon: "text-cyan-500",    border: "border-cyan-200" },
  amber:   { bg: "bg-amber-50",   icon: "text-amber-500",   border: "border-amber-200" },
  rose:    { bg: "bg-rose-50",    icon: "text-rose-500",    border: "border-rose-200" },
  red:     { bg: "bg-red-50",     icon: "text-red-500",     border: "border-red-200" },
  emerald: { bg: "bg-emerald-50", icon: "text-emerald-500", border: "border-emerald-200" },
  pink:    { bg: "bg-pink-50",    icon: "text-pink-500",    border: "border-pink-200" },
  orange:  { bg: "bg-orange-50",  icon: "text-orange-500",  border: "border-orange-200" },
  indigo:  { bg: "bg-indigo-50",  icon: "text-indigo-500",  border: "border-indigo-200" },
};

export default function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-badge mb-4">
            <Stethoscope size={14} />
            Nuestros Servicios
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: "var(--font-poppins)" }}>
            Medicina veterinaria{" "}
            <span className="text-gradient">integral</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Ofrecemos una amplia gama de servicios médicos con tecnología de última generación y el equipo más especializado de San Borja.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map(({ icon: Icon, title, desc, benefits, time, color }, i) => {
            const c = colorMap[color];
            return (
              <div
                key={title}
                className={`card-hover group relative bg-white rounded-3xl p-6 border-2 transition-all duration-300 cursor-pointer ${
                  hovered === i ? `${c.border} shadow-xl` : "border-gray-100 shadow-sm"
                }`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className={`w-12 h-12 rounded-2xl ${c.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={22} className={c.icon} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2" style={{ fontFamily: "var(--font-poppins)" }}>
                  {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{desc}</p>

                {hovered === i && (
                  <div className="border-t border-gray-100 pt-4 space-y-2">
                    {benefits.map((b) => (
                      <div key={b} className="flex items-center gap-2 text-xs text-gray-600">
                        <div className={`w-1.5 h-1.5 rounded-full ${c.icon.replace("text-", "bg-")}`} />
                        {b}
                      </div>
                    ))}
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-gray-400">⏱ {time}</span>
                      <a
                        href="#contacto"
                        className={`text-xs font-semibold ${c.icon} flex items-center gap-1 hover:gap-2 transition-all`}
                      >
                        Reservar <ArrowRight size={12} />
                      </a>
                    </div>
                  </div>
                )}

                {hovered !== i && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">⏱ {time}</span>
                    <ArrowRight size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-8 py-4 bg-pharmavet text-white rounded-2xl font-semibold hover:opacity-90 transition-all hover:-translate-y-1 shadow-lg hover:shadow-xl"
          >
            Reservar una Consulta
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
