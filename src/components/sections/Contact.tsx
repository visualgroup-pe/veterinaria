"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "", phone: "", pet: "", service: "", message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const services = [
    "Consulta General", "Vacunación", "Desparasitación", "Laboratorio",
    "Ecografía", "Radiografía", "Cirugía", "Grooming", "Baño Medicado",
    "Plan Preventivo", "Emergencia", "Otro",
  ];

  return (
    <section id="contacto" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-badge mb-4 mx-auto w-fit">
            <MapPin size={14} />
            Contacto
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: "var(--font-poppins)" }}>
            Estamos aquí{" "}
            <span className="text-gradient">para ayudarte</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Reserva una cita, haz una consulta o simplemente salúdanos. Tu mascota es nuestra prioridad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info + Map */}
          <div className="space-y-8">
            {/* Contact info cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: MapPin,
                  title: "Ubicación",
                  text: "Av. Julio Bailetti 713, San Borja, Lima",
                  color: "text-[#0D5C91]",
                  bg: "bg-blue-50",
                },
                {
                  icon: Phone,
                  title: "Teléfono",
                  text: "+51 987 654 321",
                  color: "text-green-600",
                  bg: "bg-green-50",
                  href: "tel:+51987654321",
                },
                {
                  icon: Mail,
                  title: "Email",
                  text: "contacto@pharmavet.pe",
                  color: "text-amber-600",
                  bg: "bg-amber-50",
                  href: "mailto:contacto@pharmavet.pe",
                },
                {
                  icon: Clock,
                  title: "Horario",
                  text: "Lun-Sáb 8am-8pm\nDom 9am-2pm",
                  color: "text-violet-600",
                  bg: "bg-violet-50",
                },
              ].map(({ icon: Icon, title, text, color, bg, href }) => (
                <div key={title} className="p-5 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
                    <Icon size={18} className={color} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{title}</p>
                    {href ? (
                      <a href={href} className={`text-sm ${color} hover:underline whitespace-pre-line`}>
                        {text}
                      </a>
                    ) : (
                      <p className="text-sm text-gray-500 whitespace-pre-line">{text}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.2!2d-77.0!3d-12.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDA2JzAwLjAiUyA3N8KwMDAnMDAuMCJX!5e0!3m2!1ses!2spe!4v1234567890"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Pharmavet"
              />
            </div>

            {/* WhatsApp quick */}
            <a
              href="https://wa.me/51987654321?text=Hola%2C%20quisiera%20información%20sobre%20los%20servicios%20veterinarios%20de%20Pharmavet."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-green-50 border border-green-200 hover:bg-green-100 transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center text-white text-2xl">
                💬
              </div>
              <div>
                <p className="font-bold text-green-700">Escríbenos por WhatsApp</p>
                <p className="text-green-600 text-sm">Respuesta inmediata · +51 987 654 321</p>
              </div>
            </a>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-pharmavet">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-5">
                  <CheckCircle size={40} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
                  ¡Solicitud enviada!
                </h3>
                <p className="text-gray-500 mb-6">
                  Te contactaremos en menos de 2 horas para confirmar tu cita. También puedes escribirnos por WhatsApp para atención inmediata.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 bg-[#0D5C91] text-white rounded-xl font-semibold hover:bg-[#0a4a76] transition-colors"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "var(--font-poppins)" }}>
                  Reservar una Cita
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                  Completa el formulario y te confirmamos en menos de 2 horas.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Nombre completo *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="María García"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0D5C91] focus:ring-2 focus:ring-[#0D5C91]/20 outline-none transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Celular *
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+51 987 654 321"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0D5C91] focus:ring-2 focus:ring-[#0D5C91]/20 outline-none transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Nombre y especie de tu mascota *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Luna – Perro (Golden Retriever)"
                      value={form.pet}
                      onChange={(e) => setForm({ ...form, pet: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0D5C91] focus:ring-2 focus:ring-[#0D5C91]/20 outline-none transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Servicio de interés
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0D5C91] focus:ring-2 focus:ring-[#0D5C91]/20 outline-none transition-all text-sm bg-white"
                    >
                      <option value="">Selecciona un servicio</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Mensaje adicional
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Cuéntanos sobre tu mascota o el motivo de la consulta..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0D5C91] focus:ring-2 focus:ring-[#0D5C91]/20 outline-none transition-all text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-pharmavet text-white rounded-2xl font-bold hover:opacity-90 transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
                  >
                    <Send size={18} />
                    Reservar Cita Ahora
                  </button>

                  <p className="text-center text-xs text-gray-400">
                    Al enviar, aceptas nuestra{" "}
                    <a href="#" className="text-[#0D5C91] hover:underline">política de privacidad</a>.
                    Tu información es confidencial.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
