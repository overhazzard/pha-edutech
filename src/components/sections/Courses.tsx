"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Check, Download } from "lucide-react";
import { IconBrain, IconBinaryTree, IconCode } from "@tabler/icons-react";


/* ---------- data ---------- */
const courses = [
  {
    badge: "Para emprendedores",
    name: "Desarrollo Web Moderno con IA",
    image: "/html.png",
    temario: "/Desarrollo_Web_con_IA.png",
    desc: "Crea sitios web modernos potenciados con IA. Aprende a combinar HTML, Tailwind, JavaScript y herramientas de IA para construir proyectos monetizables.",
    list: [
      "HTML, Tailwind y JavaScript desde lo esencial",
      "Integración de herramientas de IA",
      "Diseño responsivo y buenas prácticas",
      "Landing page publicada en internet",
    ],
    price: "S/ 99",
    waLink: "https://wa.me/51932927716?text=Quiero%20inscribirme%20al%20curso%20de%20Desarrollo%20Web%20Moderno%20con%20IA",
  },
  {
    badge: "Alta Demanda",
    name: "Python Fundamentals",
    image: "/python.png",
    temario: "/Python_Fundamentals.png",
    desc: "Domina Python, el lenguaje más usado en el mundo. Desde la sintaxis básica hasta proyectos funcionales que puedes incluir en tu portafolio.",
    list: [
      "Fundamentos de Python paso a paso",
      "Variables, funciones, estructuras de datos",
      "Automatización de tareas cotidianas",
      "Proyectos prácticos incluidos",
    ],
    price: "S/ 99",
    waLink: "https://wa.me/51932927716?text=Quiero%20inscribirme%20al%20curso%20de%20Python%20Fundamentals",
  },
  {
    badge: "Para principiantes",
    name: "Lógica de Programación",
    image: "/logica.png",
    temario: "/Lógica_de_Programación_desde_cero.png",
    desc: "El punto de partida ideal si nunca has programado. Aprende a pensar como programador y construye la base que necesitas para cualquier lenguaje o tecnología.",
    list: [
      "Pensamiento computacional y algoritmos",
      "Diagramas de flujo y pseudocódigo",
      "Resolución de problemas con lógica",
      "Base sólida para cualquier lenguaje",
    ],
    price: "S/ 99",
    waLink: "https://wa.me/51932927716?text=Quiero%20inscribirme%20al%20curso%20de%20Lógica%20de%20Programación",
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.12 } }),
};

export default function Courses() {
  return (
    <section id="courses" className="py-24 px-6 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-black text-4xl lg:text-5xl text-white mb-3">
            Los cursos que están transformando carreras
          </h2>
          <p className="text-[#6B7280] text-lg max-w-xl">
            Elige tu camino y empieza a construir tu carrera tech hoy.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map(({ badge, name, desc, list, price, waLink, image, temario }, i) => {
            return (
              <motion.div
                key={name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={cardVariants}
                whileHover={{ scale: 1.02, boxShadow: "0 0 28px 2px rgba(79,70,229,0.15), 0 0 0 1px rgba(79,70,229,0.3)" }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className="rounded-2xl overflow-hidden flex flex-col" style={{ border: "1px solid rgba(255,255,255,0.08)" }}
              >
                {/* Card header with image */}
                <div
                  className="px-6 pt-28 pb-6 relative overflow-hidden"
                  style={{
                    backgroundImage: `url('${image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {/* Dark overlay */}
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80" />

                  <div className="relative z-10">
                    <div className="mb-3">
                      <a
                        href={temario}
                        download
                        className="inline-flex items-center gap-1 text-[10px] font-bold tracking-widest text-white rounded-[6px] px-3 py-1 uppercase hover:opacity-80 transition-opacity duration-200"
                        style={{ background: "#000000", border: "1px solid rgba(255,255,255,0.2)", fontFamily: "var(--font-space-mono)" }}
                      >
                        <Download size={10} />
                        Temario
                      </a>
                    </div>
                    <h3 className="font-bold text-white text-xl leading-snug">{name}</h3>
                  </div>
                </div>

                {/* Card body */}
                <div className="bg-[#141414] px-6 pt-5 pb-6 flex flex-col flex-1">
                  <p className="text-[#6B7280] text-sm leading-relaxed mb-5">{desc}</p>

                  {/* Checklist */}
                  <ul className="flex flex-col gap-2.5 mb-6 flex-1">
                    {list.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#cccccc]">
                        <Check size={14} className="text-[#4F46E5] mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Divider */}
                  <div className="mb-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-space-mono)" }}>{price}</span>
                      <span className="text-[#6B7280] text-xs">/ curso</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-white text-xs font-bold rounded-[6px] px-5 py-2.5 hover:opacity-90 transition-opacity"
                        style={{ background: "#4F46E5", boxShadow: "0 0 16px rgba(79,70,229,0.35)" }}
                      >
                        Inscribirme <ArrowRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Beneficios */}
        <p className="mt-8 text-center text-sm text-[#6B7280]">
          Con tu inscripción accedes a: Seminario de introducción a la carrera gratis · Grupo WhatsApp · Recursos y roadmaps
        </p>

      </div>
    </section>
  );
}
