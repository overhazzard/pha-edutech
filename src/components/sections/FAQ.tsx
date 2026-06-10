"use client";

// TODO 21st.dev FAQ:
// https://21st.dev/community/components/s/accordion

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const faqs = [
  {
    q: "¿Necesito conocimientos previos para los cursos?",
    a: "No. Todos los cursos empiezan desde cero absoluto. Solo necesitas ganas de aprender. Nunca asumimos que ya sabes algo.",
  },
  {
    q: "¿Cómo son las clases en vivo?",
    a: "Las clases se dictan por Microsoft Teams en horarios establecidos. Puedes hacer preguntas en tiempo real directamente al instructor.",
  },
  {
    q: "¿Qué pasa si no puedo asistir a una clase?",
    a: "Todas las sesiones quedan grabadas y disponibles para que puedas verlas cuando quieras, sin límite de tiempo. No te perderás nada.",
  },
  {
    q: "¿Cuánto cuestan los cursos?",
    a: "Todos nuestros cursos tienen un precio de S/99. Si quieres probar antes de comprometerte, puedes pagar por sesión individual y decidir si continúas. Escríbenos por WhatsApp para conocer las fechas de inicio y el precio por sesión.",
  },
  {
    q: "¿El seminario es realmente gratis?",
    a: "Sí, 100% gratuito. Solo regístrate por WhatsApp y te enviamos el acceso al MS Teams. Sin condiciones ocultas.",
  },
  {
    q: "¿Recibo algún certificado?",
    a: "Sí. Al completar cada curso recibes un certificado de participación que puedes agregar a tu CV y LinkedIn.",
  },
];

export default function FAQ() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="faq" className="py-24 px-6 relative overflow-hidden bg-[#000000]">
      <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(79,70,229,0.08) 1px, transparent 1px)", backgroundSize: "28px 28px", zIndex: 0 }} />
      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-black text-4xl lg:text-5xl text-white mb-3">
            Resolvemos tus dudas
          </h2>
          <p className="text-[#6B7280] text-lg">
            Todo lo que necesitas saber antes de empezar.
          </p>
        </div>

        {/* Accordion */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <Accordion
            multiple={false}
            className="space-y-3 flex flex-col"
          >
            {faqs.map(({ q, a }, i) => (
              <AccordionItem
                key={i}
                value={i}
                className="rounded-xl px-5 data-[state=open]:border-[#4F46E5]/40 transition-colors duration-200"
                style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <AccordionTrigger className="text-white text-left text-sm font-semibold py-5 hover:no-underline transition-colors duration-200 [&>svg]:text-[#6B7280]">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-[#6B7280] text-sm leading-relaxed pb-5">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
