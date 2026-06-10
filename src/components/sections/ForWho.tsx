"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const cards = [
  {
    title: "Aspirantes a carreras tech",
    desc: "Quieres estudiar Ingeniería de Sistemas, Software, Informática o una carrera técnica relacionada y no sabes por dónde empezar.",
  },
  {
    title: "Estudiantes de primeros ciclos",
    desc: "Estás en los primeros semestres de tu carrera y los cursos de programación se te hacen difíciles. Aquí empezamos desde 0.",
  },
  {
    title: "Profesionales en reconversión",
    desc: "Vienes de otra carrera y quieres dar tus primeros pasos en tecnología y programación sin sentirte perdido.",
  },
];

export default function ForWho() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="forwhom"
      className="py-24 px-6 relative overflow-hidden bg-[#000000]"
    >
      <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(79,70,229,0.08) 1px, transparent 1px)", backgroundSize: "28px 28px", zIndex: 0 }} />
      {/* Overlay */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      />
      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-black text-4xl lg:text-5xl text-white">¿Este es tu lugar?</h2>
        </div>

        {/* Cards */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map(({ title, desc }, i) => (
            <motion.div
              key={title}
              className="relative rounded-2xl p-6 pt-8 overflow-hidden transition-colors duration-300"
              style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.08)" }}
              initial={{ opacity: 0, x: i === 0 ? -60 : i === 2 ? 60 : 0, y: i === 1 ? 60 : 0 }}
              animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Top cyan line */}
              <div
                aria-hidden
                className="absolute top-0 left-6"
                style={{ width: 40, height: 2, background: "#4F46E5" }}
              />
              <h3 className="font-semibold text-white text-base mb-2.5">{title}</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}
