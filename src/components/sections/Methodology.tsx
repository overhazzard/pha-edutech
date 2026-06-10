"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    title: "Te inscribes",
    desc: "Escríbenos por WhatsApp y te guiamos en todo el proceso. Solo necesitamos tu correo para enviarte los links de las sesiones.",
  },
  {
    title: "Clases en vivo por Teams",
    desc: "Cada sesión es en Microsoft Teams. Interactúa, pregunta y aprende en tiempo real con el grupo.",
  },
  {
    title: "Repasa cuando quieras",
    desc: "Después de cada clase tienes acceso a la grabación para repasar sin límite de tiempo ni fecha de vencimiento.",
  },
  {
    title: "Obtén tu certificado",
    desc: "Al completar el curso recibes tu certificado de participación, listo para agregar a tu CV y LinkedIn.",
  },
];

export default function Methodology() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="methodology" className="py-24 px-6 bg-[#0A0A0A]">
      <div className="max-w-[680px] mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-black text-4xl lg:text-5xl text-white mb-3 lg:whitespace-nowrap">
            Así aprenderás con nosotros
          </h2>
          <p className="text-[#6B7280] text-lg">
            Simple, claro y pensado para quien empieza desde cero.
          </p>
        </div>

        {/* Timeline */}
        <div ref={ref} className="flex flex-col">
          {steps.map(({ title, desc }, i) => {
            const isLast = i === steps.length - 1;
            return (
              <div key={title} className="flex flex-row gap-6">

                {/* Left: circle + connector */}
                <div className="flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.2 }}
                    className="w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-sm shrink-0 z-10"
                    style={{ borderColor: "#4F46E5", color: "#4F46E5", background: "transparent", fontFamily: "var(--font-space-mono)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </motion.div>

                  {!isLast && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={inView ? { scaleY: 1 } : {}}
                      transition={{ duration: 0.4, delay: i * 0.2 + 0.3 }}
                      className="w-[2px] flex-1 my-1"
                      style={{ background: "rgba(79,70,229,0.25)", transformOrigin: "top" }}
                    />
                  )}
                </div>

                {/* Right: content */}
                <motion.div
                  className={"max-w-[560px] " + (!isLast ? "pb-8" : "")}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.2 + 0.1 }}
                >
                  <h3 className="font-bold text-lg text-white mb-2">{title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{desc}</p>
                </motion.div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
