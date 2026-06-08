import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Share2, Link2, Tv2, MessageSquare } from "lucide-react";

const services = [
  "Consulta General",
  "Vacunación",
  "Laboratorio Clínico",
  "Ecografías y Radiografías",
  "Cirugías Programadas",
  "Baño Medicado",
  "Grooming Premium",
  "Planes Preventivos",
];

const quickLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Spa & Grooming", href: "#grooming" },
  { label: "Planes Preventivos", href: "#planes" },
  { label: "Blog", href: "#blog" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white">
      {/* Top CTA Banner */}
      <div className="bg-pharmavet py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
            ¿Tu mascota necesita atención?
          </h3>
          <p className="text-white/80 mb-6 text-lg">
            Reserva una cita ahora y recibe atención veterinaria de primer nivel.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#contacto"
              className="px-8 py-3.5 bg-white text-[#0D5C91] rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg"
            >
              Reservar Cita Ahora
            </a>
            <a
              href="https://wa.me/51987654321?text=Hola%2C%20quisiera%20información%20sobre%20los%20servicios%20veterinarios%20de%20Pharmavet."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-white/10 border border-white/30 text-white rounded-xl font-bold hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              Escribir al WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-pharmavet flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div>
                <p className="font-bold text-xl" style={{ fontFamily: "var(--font-poppins)" }}>
                  PHARMA<span className="text-[#FFB84D]">VET</span>
                </p>
                <p className="text-xs text-gray-400">Clínica Veterinaria</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Porque su salud también es nuestra prioridad. Más de 10 años cuidando a las mascotas de las familias limeñas con amor, profesionalismo y tecnología.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Share2, href: "#", label: "Facebook" },
                { icon: Link2, href: "#", label: "Instagram" },
                { icon: Tv2, href: "#", label: "YouTube" },
                { icon: MessageSquare, href: "#", label: "Twitter" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0D5C91] hover:border-[#0D5C91] transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-5">Navegación</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#16C5C5] transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#16C5C5] inline-block" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-5">Servicios</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-gray-400 text-sm flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#FFB84D] inline-block" />
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#16C5C5] mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">
                  Av. Julio Bailetti 713, San Borja, Lima, Perú
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#16C5C5] shrink-0" />
                <a href="tel:+51987654321" className="text-gray-400 hover:text-white text-sm transition-colors">
                  +51 987 654 321
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#16C5C5] shrink-0" />
                <a href="mailto:contacto@pharmavet.pe" className="text-gray-400 hover:text-white text-sm transition-colors">
                  contacto@pharmavet.pe
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-[#16C5C5] mt-0.5 shrink-0" />
                <div className="text-gray-400 text-sm">
                  <p>Lun – Sáb: 8:00 AM – 8:00 PM</p>
                  <p>Dom: 9:00 AM – 2:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-sm">
            © 2024 PHARMAVET. Todos los derechos reservados.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
