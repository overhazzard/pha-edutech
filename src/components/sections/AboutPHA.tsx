"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const blocks = [
  {
    label: "Misión",
    text: "Acompañar a cada persona en su camino hacia la programación, con una metodología clara y cercana que marque la diferencia entre rendirse y avanzar.",
  },
  {
    label: "Visión",
    text: "Ser la academia tech de referencia en Perú y Latinoamérica para quienes dan sus primeros pasos en programación — reconocida por su cercanía, calidad y resultados reales.",
  },
];

export default function AboutPHA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="bg-[#0A0A0A] py-24 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

        {/* Left column */}
        <motion.div
          className="lg:w-[40%] shrink-0"
          initial={{ opacity: 0, x: -32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-4 lg:whitespace-nowrap">
            Sin miedo a <span style={{ color: "#ffffff" }}>empezar</span>
          </h2>
          <p className="text-[#888888] text-base leading-relaxed">
            P.H.A EduTech nació para quienes sienten que la tecnología no es para ellos. Somos una academia peruana que cree que cualquier persona, sin importar su punto de partida, puede construir una carrera en el mundo tech.
          </p>
        </motion.div>

        {/* Right column */}
        <div className="flex-1 w-full">
          {blocks.map(({ label, text }, i) => (
            <motion.div
              key={label}
              className="py-8"
              style={{ borderBottom: i < blocks.length - 1 ? "1px solid #222222" : "none" }}
              initial={{ opacity: 0, x: 32 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-medium text-white uppercase tracking-widest">
                  {label}
                </span>
              </div>
              <p className="text-base text-[#888888] leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
