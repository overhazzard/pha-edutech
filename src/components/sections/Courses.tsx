"use client";

import { IconArrowRight } from "@tabler/icons-react";

const courses = [

  {
    img: "/python0.png",
    title: "Python Fundamentals",
    alt: "Curso Python Fundamentals — Inicio 13 de Julio",
  },
  {
    img: "/web0.png",
    title: "Desarrollo Web con IA Generativa",
    alt: "Curso Desarrollo Web con IA Generativa — Inicio 14 de Julio",
  },
  {
    img: "/logica0.png",
    title: "Lógica de Programación",
    alt: "Curso Lógica de Programación — Inicio 15 de Julio",
  },
];

export default function Courses() {
  return (
    <section id="cursos" style={{ backgroundColor: "#fafaf9", padding: "80px 24px", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: "1140px", margin: "0 auto", position: "relative", zIndex: 10 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={{ color: "#254fc2", fontWeight: 800, fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "12px" }}>
            Nuestros Programas
          </p>
          <h2 style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "clamp(32px, 4.5vw, 48px)", fontWeight: 800, color: "#0f172a", letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: "16px" }}>
            Elige tu punto de partida
          </h2>
          <p style={{ color: "#475569", fontSize: "clamp(16px, 1.8vw, 18px)", lineHeight: 1.6, maxWidth: "580px", margin: "0 auto" }}>
            Llévalo a tu ritmo:{" "}
            <span style={{ backgroundColor: "#254fc2", color: "#ffffff", padding: "4px 10px", borderRadius: "6px", fontWeight: 700, fontSize: "14px", display: "inline-block", margin: "0 4px", boxShadow: "0 2px 8px rgba(37,79,194,0.15)" }}>
              S/ 99
            </span>{" "}
            por el curso completo o{" "}
            <span style={{ backgroundColor: "#00bf63", color: "#0d0d0d", padding: "4px 10px", borderRadius: "6px", fontWeight: 700, fontSize: "14px", display: "inline-block", margin: "0 4px", boxShadow: "0 2px 8px rgba(0,191,99,0.15)" }}>
              S/ 25
            </span>{" "}
            por sesión individual.
          </p>
        </div>

        {/* Flyers grid */}
        <div
          className="cursos-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "28px",
            marginBottom: "48px",
          }}
        >
          {courses.map((course) => (
            <a
              key={course.img}
              href="https://wa.me/51932927716?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20el%20curso%20de%20"
              target="_blank"
              rel="noopener noreferrer"
              className="curso-card"
              style={{
                display: "block",
                borderRadius: "16px",
                overflow: "hidden",
                backgroundColor: "#0d0d0d",
                border: "1px solid rgba(0,0,0,0.05)",
                boxShadow: "0 8px 30px rgba(15,23,42,0.06)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={course.img}
                alt={course.alt}
                style={{ width: "100%", height: "auto", objectFit: "cover", display: "block" }}
              />
            </a>
          ))}
        </div>

        {/* Beneficios (Estilo Editorial Minimalista) */}
        <div style={{ marginTop: "48px", marginBottom: "44px" }}>
          <p style={{ textAlign: "center", color: "#254fc2", fontWeight: 800, fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "28px" }}>
            Todos los cursos incluyen
          </p>

          <div
            className="beneficios-editorial-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "24px",
              maxWidth: "1080px",
              margin: "0 auto",
            }}
          >
            {[
              {
                title: "Seminario de Ing. Sistemas",
                desc: "Acceso gratis para comprender la totalidad de tu carrera.",
              },
              {
                title: "Certificado de Participación",
                desc: "Acredita formalmente tus horas de estudio y proyectos prácticos.",
              },
              {
                title: "Mentoría y Soporte 24/7",
                desc: "Grupo de WhatsApp para resolver dudas en tiempo real con tutores.",
              },
              {
                title: "Repositorio de Recursos",
                desc: "Carpeta compartida con más de 50 libros, cheatsheets y código.",
              },
            ].map((item, index, arr) => (
              <div
                key={item.title}
                className="beneficio-col"
                style={{
                  padding: "0 16px",
                  borderRight: index < arr.length - 1 ? "1px solid #cbd5e1" : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <h4 style={{ fontSize: "13.5px", fontWeight: 700, color: "#0f172a", marginBottom: "6px", lineHeight: 1.3 }}>
                  {item.title}
                </h4>
                <p style={{ color: "#475569", fontSize: "12px", lineHeight: 1.45, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center" }}>
          <a
            href="https://wa.me/51932927716?text=Hola%2C%20quiero%20inscribirme%20en%20los%20cursos%20de%20PHA%20Edutech"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-courses-wa"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#00bf63",
              color: "#ffffff",
              fontWeight: 700,
              fontSize: "15px",
              padding: "16px 36px",
              borderRadius: "8px",
              textDecoration: "none",
              boxShadow: "0 4px 16px rgba(0, 191, 99, 0.2)",
            }}
          >
            Inscríbete ahora
            <IconArrowRight size={16} className="arrow-icon" style={{ transition: "transform 0.2s ease" }} />
          </a>
        </div>
      </div>

      <style>{`
        .curso-card {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .curso-card:hover {
          transform: translateY(-8px) scale(1.015);
          box-shadow: 0 20px 40px rgba(15,23,42,0.15) !important;
        }
        .btn-courses-wa {
          transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease !important;
          opacity: 1 !important;
        }
        .btn-courses-wa:hover {
          transform: scale(1.025) translateY(-1px);
          filter: brightness(1.15) !important;
          box-shadow: 0 8px 28px rgba(0, 191, 99, 0.45) !important;
          opacity: 1 !important;
        }
        .btn-courses-wa:hover .arrow-icon {
          transform: translateX(4px);
        }
        @media (max-width: 900px) {
          .cursos-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 20px !important; }
          .beneficios-editorial-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 32px 24px !important;
          }
          .beneficio-col {
            border-right: none !important;
            padding: 0 8px !important;
          }
        }
        @media (max-width: 560px) {
          .cursos-grid { grid-template-columns: 1fr !important; max-width: 360px; margin: 0 auto 32px auto !important; }
          .beneficios-editorial-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .beneficio-col {
            padding: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
