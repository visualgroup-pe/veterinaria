"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MessageCircle, Calendar, Star, Award, Users, Shield, ChevronDown } from "lucide-react";

const slides = [
  {
    bg: "from-[#0a2540] via-[#0D5C91] to-[#16C5C5]",
    emoji: "🐕",
    animal: "perro",
  },
  {
    bg: "from-[#0a1f3a] via-[#0a4a76] to-[#0D5C91]",
    emoji: "🐈",
    animal: "gato",
  },
  {
    bg: "from-[#0a2a2a] via-[#0a6060] to-[#16C5C5]",
    emoji: "🐾",
    animal: "mascota",
  },
];

const stats = [
  { icon: Users, value: "+5,000", label: "Mascotas atendidas" },
  { icon: Award, value: "10 años", label: "De experiencia" },
  { icon: Star, value: "95%", label: "Clientes recurrentes" },
  { icon: Shield, value: "24/7", label: "Atención emergencias" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const id1 = setInterval(() => {
        setCount1((v) => {
          if (v >= 5000) { clearInterval(id1); return 5000; }
          return v + 100;
        });
      }, 20);
      const id2 = setInterval(() => {
        setCount2((v) => {
          if (v >= 95) { clearInterval(id2); return 95; }
          return v + 1;
        });
      }, 30);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="inicio" className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${slides[current].bg} transition-all duration-1000`}
      />

      {/* Animated decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-white/5 blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-[#16C5C5]/10 blur-3xl" style={{ animation: "float 4s ease-in-out infinite 1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/3 blur-3xl" />

        {/* Paw prints decoration */}
        {["top-1/4 right-1/4", "top-3/4 right-1/3", "top-1/3 left-1/4"].map((pos, i) => (
          <div
            key={i}
            className="absolute text-white/5 text-6xl"
            style={{ top: pos.split(" ")[0].replace("top-", "").replace("-", ""), left: pos.split(" ")[1]?.replace("left-", "").replace("-", "") }}
          >
          </div>
        ))}
        <div className="absolute top-1/4 right-1/5 text-white/5 text-8xl">🐾</div>
        <div className="absolute bottom-1/3 left-1/5 text-white/5 text-6xl">🐾</div>
      </div>

      {/* Main Content */}
      <div className="relative flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-[#FFB84D] animate-pulse" />
                Clínica Veterinaria Premium · San Borja, Lima
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                style={{ fontFamily: "var(--font-poppins)" }}
              >
                Cuidamos a quienes te{" "}
                <span className="text-[#FFB84D]">acompañan</span>{" "}
                toda la vida.
              </h1>

              <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-xl">
                Atención veterinaria integral, grooming especializado y medicina preventiva para perros y gatos en San Borja. Más que pacientes, son parte de tu hogar.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  href="#contacto"
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-[#FFB84D] text-[#0a2540] rounded-2xl font-bold text-lg hover:bg-[#ffa520] transition-all hover:-translate-y-1 shadow-xl hover:shadow-2xl"
                >
                  <Calendar size={20} />
                  Agendar Consulta
                </Link>
                <a
                  href="https://wa.me/51987654321?text=Hola%2C%20quisiera%20información%20sobre%20los%20servicios%20veterinarios%20de%20Pharmavet."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-2xl font-bold text-lg hover:bg-white/20 transition-all"
                >
                  <MessageCircle size={20} />
                  Solicitar Información
                </a>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="glass-card rounded-2xl p-4 text-center">
                    <Icon size={20} className="text-[#FFB84D] mx-auto mb-1" />
                    <p className="text-white font-bold text-xl">{value}</p>
                    <p className="text-white/60 text-xs leading-tight">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Visual card */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative">
                {/* Main card */}
                <div className="w-80 h-80 rounded-[3rem] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-2xl">
                  <span className="text-9xl animate-float">{slides[current].emoji}</span>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-4 -left-8 glass-card rounded-2xl px-5 py-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center">
                      <Shield size={14} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-semibold">Certificados</p>
                      <p className="text-white/60 text-xs">SENASA Perú</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-8 glass-card rounded-2xl px-5 py-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1">
                      {["🐕", "🐈", "🐕", "🐈"].map((pet, i) => (
                        <div key={i} className="w-7 h-7 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center text-sm">
                          {pet}
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="text-white text-xs font-semibold">+5,000</p>
                      <p className="text-white/60 text-xs">pacientes</p>
                    </div>
                  </div>
                </div>

                <div className="absolute top-1/2 -right-12 -translate-y-1/2 glass-card rounded-2xl px-4 py-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-[#FFB84D] fill-[#FFB84D]" />
                    <div>
                      <p className="text-white text-sm font-bold">4.9/5</p>
                      <p className="text-white/60 text-xs">Valoración</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="relative flex justify-center gap-2 pb-8">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "w-8 bg-white" : "w-1.5 bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Scroll arrow */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <a href="#por-que" className="text-white/50 hover:text-white transition-colors">
          <ChevronDown size={28} className="animate-bounce" />
        </a>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path
            d="M0 60L48 50C96 40 192 20 288 15C384 10 480 20 576 28C672 36 768 40 864 36C960 32 1056 18 1152 14C1248 10 1344 16 1392 19L1440 22V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
