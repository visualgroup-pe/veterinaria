import { Tag, Clock, ArrowRight } from "lucide-react";

const promos = [
  {
    emoji: "🌿",
    badge: "Junio 2024",
    title: "Mes de la Piel Saludable",
    desc: "20% de descuento en baños dermatológicos y medicados durante todo el mes.",
    detail: "Válido Lun-Vie · Presentar esta oferta",
    color: "from-teal-500 to-emerald-500",
    expires: "30 Jun",
  },
  {
    emoji: "💉",
    badge: "Campaña Anual",
    title: "Pack Vacunación Completa",
    desc: "Vacunación completa de perro o gato con 15% de descuento al contratar antes de fin de mes.",
    detail: "Incluye cartilla digital · Stock limitado",
    color: "from-[#0D5C91] to-[#16C5C5]",
    expires: "30 Jun",
  },
  {
    emoji: "✂️",
    badge: "Fines de Semana",
    title: "Grooming Weekend",
    desc: "Baño + Corte de pelo por un precio especial los sábados.",
    detail: "Solo sábados · Sujeto a disponibilidad",
    color: "from-violet-500 to-purple-500",
    expires: "Semanal",
  },
  {
    emoji: "🐾",
    badge: "Club Pharmavet",
    title: "Trae un Amigo",
    desc: "Recomienda Pharmavet a un amigo y ambos reciben 10% de descuento en su próxima visita.",
    detail: "Programa permanente · Sin fecha de vencimiento",
    color: "from-[#FFB84D] to-orange-500",
    expires: "Permanente",
  },
];

export default function Promotions() {
  return (
    <section id="promociones" className="py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-badge mb-4 mx-auto w-fit">
            <Tag size={14} />
            Promociones del Mes
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: "var(--font-poppins)" }}>
            Ofertas especiales{" "}
            <span className="text-gradient">para tu mascota</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Aprovecha nuestras promociones exclusivas y ahorra en los mejores servicios veterinarios de San Borja.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {promos.map(({ emoji, badge, title, desc, detail, color, expires }) => (
            <div
              key={title}
              className="card-hover rounded-3xl overflow-hidden shadow-sm group"
            >
              <div className={`bg-gradient-to-br ${color} p-6 text-white`}>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-white/20 rounded-full backdrop-blur-sm">
                    {badge}
                  </span>
                  <span className="text-3xl">{emoji}</span>
                </div>
                <h3 className="text-lg font-bold mb-2 leading-tight" style={{ fontFamily: "var(--font-poppins)" }}>
                  {title}
                </h3>
                <p className="text-white/80 text-sm">{desc}</p>
              </div>
              <div className="bg-white p-5">
                <p className="text-xs text-gray-400 mb-3 flex items-center gap-1.5">
                  <Clock size={12} />
                  {detail}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-500">
                    Vence: {expires}
                  </span>
                  <a
                    href="#contacto"
                    className="text-xs text-[#0D5C91] font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Aprovechar <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
