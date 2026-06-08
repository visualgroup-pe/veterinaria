"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "¿Atienden emergencias veterinarias?",
    a: "Sí, atendemos emergencias básicas durante nuestro horario de atención (Lun-Sáb 8am-8pm, Dom 9am-2pm). Para emergencias fuera de horario, te orientamos hacia el centro de emergencias veterinarias más cercano. Los pacientes con Plan Premium tienen prioridad máxima.",
  },
  {
    q: "¿Necesito cita previa para traer a mi mascota?",
    a: "Recomendamos siempre reservar cita previa para garantizar la atención de tu veterinario de confianza. Sin embargo, aceptamos consultas de urgencia sin cita previa sujeto a disponibilidad. Puedes reservar por WhatsApp, teléfono o directamente en nuestra web.",
  },
  {
    q: "¿Cuánto tiempo dura un baño medicado?",
    a: "Un baño medicado tiene una duración aproximada de 1.5 a 2 horas dependiendo del tamaño de la mascota. Es importante que el shampoo activo permanezca en la piel el tiempo necesario para su correcta absorción. Te informaremos el tiempo exacto al momento de la reserva.",
  },
  {
    q: "¿Qué vacunas necesita mi perro o gato?",
    a: "Para perros: vacuna múltiple (moquillo, parvovirus, hepatitis, leptospirosis), antirrábica y bordetella. Para gatos: triple felina (herpesvirus, calicivirus, panleucopenia) y antirrábica. El calendario depende de la edad y si es cachorro o adulto. Te preparamos un plan personalizado.",
  },
  {
    q: "¿Atienden gatos? ¿Tienen consultorios especiales?",
    a: "¡Sí! Contamos con un consultorio felino exclusivo con ambiente anti-estrés: aromas calmantes, superficies apropiadas y veterinarias especializadas en medicina felina. Entendemos que los gatos son pacientes únicos que necesitan un trato diferente.",
  },
  {
    q: "¿Cuánto cuesta una consulta general?",
    a: "La consulta general tiene un costo de S/ 60. Con nuestros planes preventivos, las consultas están incluidas y puedes ahorrar significativamente. Contáctanos para más información sobre nuestros planes desde S/ 189.",
  },
  {
    q: "¿Realizan cirugías en la clínica?",
    a: "Sí, realizamos cirugías programadas como esterilizaciones, resecciones cutáneas y otros procedimientos de complejidad media. Contamos con quirófano equipado, anestesia monitoreada y protocolo de recuperación post-operatoria.",
  },
  {
    q: "¿Tienen servicio de recojo y entrega a domicilio?",
    a: "Estamos implementando nuestro servicio de movilidad veterinaria. Por el momento, puedes comunicarte con nosotros para consultar sobre disponibilidad de servicios a domicilio básicos en el área de San Borja y distritos aledaños.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#F5F7FA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-badge mb-4 mx-auto w-fit">
            <HelpCircle size={14} />
            Preguntas Frecuentes
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: "var(--font-poppins)" }}>
            ¿Tienes dudas?{" "}
            <span className="text-gradient">Nosotros respondemos</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Encontramos las respuestas más comunes que nuestros clientes necesitan saber.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl overflow-hidden border transition-all duration-200 ${
                open === i ? "border-[#0D5C91] shadow-md" : "border-gray-100 shadow-sm"
              }`}
            >
              <button
                className="w-full text-left px-7 py-5 flex items-start justify-between gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-gray-900 leading-snug" style={{ fontFamily: "var(--font-poppins)" }}>
                  {faq.q}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-[#0D5C91] shrink-0 mt-0.5 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-7 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 rounded-3xl bg-white border border-gray-100">
          <p className="text-gray-600 mb-4">
            ¿No encontraste lo que buscabas? Contáctanos directamente.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/51987654321?text=Hola%2C%20tengo%20una%20consulta%20sobre%20Pharmavet."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors"
            >
              💬 Escribir al WhatsApp
            </a>
            <a
              href="tel:+51987654321"
              className="px-6 py-3 bg-[#0D5C91] text-white rounded-xl font-semibold hover:bg-[#0a4a76] transition-colors"
            >
              📞 Llamar ahora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
