"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { IconCheck } from "@tabler/icons-react";
import { useForm, ValidationError } from "@formspree/react";

const benefits = [
  "Seminario gratis incluido (valor S/20)",
  "Acceso a grupo WhatsApp exclusivo",
  "Recursos, roadmaps y libros compartidos",
  "Certificado de participación incluido",
  "Grabaciones de cada sesión disponibles",
  "Sin pagos ocultos ni mensualidades",
];

export default function CTAFinal() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formspree, handleSubmit] = useForm("mqadojpp");

  const inputClass =
    "w-full text-white text-sm rounded-[6px] px-4 py-3 outline-none placeholder-[#6B7280] transition-colors duration-200 focus:border-[#4F46E5] appearance-none";
  const inputStyle = { background: "#0A0A0A", border: "1px solid rgba(255,255,255,0.08)" };

  return (
    <section id="cta-final" className="py-24 px-6 bg-[#0A0A0A]" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      <motion.div
        ref={ref}
        className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-16 items-start"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        {/* Columna izquierda */}
        <div className="flex-1">
          <span className="text-xs uppercase tracking-widest mb-4 block" style={{ color: "#4F46E5", fontFamily: "var(--font-space-mono)" }}>Inscríbete</span>
          <h2 className="font-black text-4xl lg:text-5xl text-white leading-tight">
            Da el primer paso hoy
          </h2>
          <p className="text-[#6B7280] text-sm leading-relaxed mt-4">
            Completa el formulario y te contactamos en menos de 24 horas.
          </p>
          <ul className="mt-8 flex flex-col gap-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm text-[#6B7280]">
                <IconCheck size={16} className="shrink-0" style={{ color: "#4F46E5" }} />
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* Columna derecha — Formulario */}
        <div className="flex-1 w-full rounded-[12px] p-8" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.08)" }}>
          {formspree.succeeded ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
              <IconCheck size={40} className="text-white" />
              <p className="text-white font-bold text-lg">¡Solicitud enviada!</p>
              <p className="text-[#6B7280] text-sm">Te contactamos en menos de 24 horas.</p>
            </div>
          ) : (
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-[#6B7280]">Nombre completo *</label>
              <input type="text" name="nombre" placeholder="Tu nombre" required className={inputClass} style={{ background: "#0A0A0A", border: "1px solid rgba(255,255,255,0.08)" }} />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-[#6B7280]">WhatsApp / Teléfono *</label>
              <input type="tel" name="telefono" placeholder="+51 999 999 999" required className={inputClass} style={inputStyle} />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-[#6B7280]">Correo electrónico *</label>
              <input type="email" name="email" placeholder="tu@correo.com" required className={inputClass} style={inputStyle} />
              <ValidationError field="email" prefix="Email" errors={formspree.errors} className="text-red-400 text-xs" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-[#6B7280]">¿Qué curso te interesa? *</label>
              <div className="relative">
                <select name="curso" required defaultValue="" className={inputClass + " pr-10"} style={inputStyle}>
                  <option value="" disabled>Selecciona un curso</option>
                  <option value="Desarrollo Web Moderno con IA">Desarrollo Web Moderno con IA</option>
                  <option value="Python Fundamentals">Python Fundamentals</option>
                  <option value="Lógica de Programación desde cero">Lógica de Programación desde cero</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs text-[#6B7280]">¿Alguna pregunta? (opcional)</label>
              <textarea name="mensaje" placeholder="Escríbenos lo que necesitas saber..." rows={3} className={inputClass + " resize-none"} style={inputStyle} />
            </div>

            <button
              type="submit"
              disabled={formspree.submitting}
              className="w-full text-white font-bold text-sm rounded-[6px] px-6 py-3 hover:opacity-90 transition-opacity duration-200 mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ background: "#4F46E5", boxShadow: "0 0 20px rgba(79,70,229,0.4)" }}
            >
              {formspree.submitting ? "Enviando..." : "Enviar solicitud →"}
            </button>

            <p className="text-sm text-[#6B7280] text-center mt-1">
              O escríbenos directamente por{" "}
              <a href="https://wa.me/51932927716" target="_blank" rel="noopener noreferrer" className="text-white underline hover:opacity-80 transition-opacity">
                WhatsApp
              </a>
            </p>

          </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
