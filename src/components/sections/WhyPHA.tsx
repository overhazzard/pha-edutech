"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    title: "Desde cero garantizado",
    desc: "Empezamos desde 0. Sin importar si nunca tocaste una línea de código.",
  },
  {
    title: "Clases en vivo",
    desc: "Interactúa en tiempo real. Preguntas respondidas al instante, sin videos grabados sin respuesta.",
  },
  {
    title: "Certificado por curso",
    desc: "Certificado por curso. Al terminar, recibes un certificado que puedes añadir a tu CV.",
  },
  {
    title: "Acompañamiento cercano",
    desc: "No eres un número en nuestra plataforma. Cada alumno recibe atención personalizada.",
  },
];

export default function WhyPHA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="why" className="py-24 px-6 relative overflow-hidden bg-[#000000]">
      <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, #ffffff22 1px, transparent 1px)", backgroundSize: "28px 28px", zIndex: 0 }} />
      <div className="relative z-10 max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-black text-4xl lg:text-5xl text-white mb-3">
            Por qué elegirnos
          </h2>
          <p className="text-[#888888] text-lg max-w-xl">
            Cuatro razones para empezar tu carrera tech con nosotros.
          </p>
        </div>

        {/* Grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
              animate={inView ? { opacity: 1, filter: "blur(0px)", y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className={
                "px-8 py-8 border border-[#222222] rounded-xl lg:rounded-none lg:border-0 lg:border-r " +
                (i < features.length - 1 ? "lg:border-[#222222]" : "lg:border-transparent")
              }
            >
              <h3 className="text-lg font-bold text-[#ffffff] mb-2">{title}</h3>
              <p className="text-sm text-[#888888] leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
