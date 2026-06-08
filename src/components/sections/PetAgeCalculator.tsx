"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";

function calcDogAge(humanYears: number): string {
  if (humanYears <= 0) return "—";
  if (humanYears === 1) return "~15 años en humano";
  if (humanYears === 2) return "~24 años en humano";
  return `~${24 + (humanYears - 2) * 5} años en humano`;
}

function calcCatAge(humanYears: number): string {
  if (humanYears <= 0) return "—";
  if (humanYears === 1) return "~15 años en humano";
  if (humanYears === 2) return "~24 años en humano";
  return `~${24 + (humanYears - 2) * 4} años en humano`;
}

function getLifeStage(years: number, species: "dog" | "cat"): { stage: string; emoji: string; advice: string } {
  const dogStages = [
    { max: 1, stage: "Cachorro", emoji: "🐶", advice: "Época crucial para vacunas y socialización." },
    { max: 3, stage: "Joven", emoji: "🐕", advice: "Lleno de energía. Ideal para esterilización preventiva." },
    { max: 7, stage: "Adulto", emoji: "🐕‍🦺", advice: "Mantén chequeos anuales y dieta balanceada." },
    { max: 11, stage: "Senior", emoji: "🦮", advice: "Chequeos semestrales. Atención a articulaciones." },
    { max: 99, stage: "Geriátrico", emoji: "💛", advice: "Cuidados especiales con nuestro programa geriátrico." },
  ];
  const catStages = [
    { max: 1, stage: "Gatito", emoji: "🐱", advice: "Época crucial para vacunas y socialización felina." },
    { max: 3, stage: "Joven", emoji: "🐈", advice: "Activo y curioso. Momento ideal para esterilización." },
    { max: 7, stage: "Adulto", emoji: "🐈‍⬛", advice: "Mantén visitas anuales y dieta apropiada." },
    { max: 11, stage: "Senior", emoji: "😺", advice: "Control renal y dental cada 6 meses." },
    { max: 99, stage: "Geriátrico", emoji: "💛", advice: "Programa geriátrico felino personalizado." },
  ];
  const stages = species === "dog" ? dogStages : catStages;
  return stages.find((s) => years <= s.max) || stages[stages.length - 1];
}

export default function PetAgeCalculator() {
  const [species, setSpecies] = useState<"dog" | "cat">("dog");
  const [years, setYears] = useState(1);
  const [months, setMonths] = useState(0);

  const totalYears = years + months / 12;
  const humanEquivalent = species === "dog" ? calcDogAge(years) : calcCatAge(years);
  const lifeStage = getLifeStage(totalYears, species);

  return (
    <section id="calculadora" className="py-16 bg-pharmavet">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium mb-4">
            <Calculator size={14} />
            Herramienta Interactiva
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-poppins)" }}>
            Calculadora de Edad de tu Mascota
          </h2>
          <p className="text-white/70">
            Descubre en qué etapa de vida se encuentra tu compañero y qué cuidados necesita.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Controls */}
            <div className="space-y-6">
              {/* Species */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Tipo de mascota</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: "dog" as const, label: "Perro", emoji: "🐕" },
                    { value: "cat" as const, label: "Gato", emoji: "🐈" },
                  ].map(({ value, label, emoji }) => (
                    <button
                      key={value}
                      onClick={() => setSpecies(value)}
                      className={`py-4 rounded-2xl font-medium transition-all text-sm flex flex-col items-center gap-2 ${
                        species === value
                          ? "bg-[#0D5C91] text-white shadow-md scale-105"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <span className="text-2xl">{emoji}</span>
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Age */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Años: <span className="text-[#0D5C91]">{years}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={20}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full accent-[#0D5C91]"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>0</span><span>5</span><span>10</span><span>15</span><span>20</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Meses adicionales: <span className="text-[#0D5C91]">{months}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={11}
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="w-full accent-[#16C5C5]"
                />
              </div>
            </div>

            {/* Results */}
            <div className="flex flex-col gap-5">
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-[#F5F7FA] to-[#e8f4fd]">
                <div className="text-5xl mb-3">{lifeStage.emoji}</div>
                <p className="text-sm text-gray-500 mb-1">Etapa de vida</p>
                <p className="text-2xl font-bold text-[#0D5C91]" style={{ fontFamily: "var(--font-poppins)" }}>
                  {lifeStage.stage}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200">
                <p className="text-xs text-amber-600 font-semibold mb-1">Equivalente humano</p>
                <p className="text-xl font-bold text-amber-700">{humanEquivalent}</p>
              </div>

              <div className="p-5 rounded-2xl bg-green-50 border border-green-200">
                <p className="text-xs text-green-600 font-semibold mb-2">💡 Consejo Pharmavet</p>
                <p className="text-sm text-green-700">{lifeStage.advice}</p>
              </div>

              <a
                href="#contacto"
                className="block text-center py-3.5 bg-pharmavet text-white rounded-2xl font-semibold hover:opacity-90 transition-opacity"
              >
                Reservar Chequeo para {species === "dog" ? "Mi Perro" : "Mi Gato"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
