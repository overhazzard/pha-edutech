"use client";

import { IconArrowRight } from "@tabler/icons-react";

const seminarios = [
  {
    img: "/seminario.png",
    alt: "Seminario: Introducción a la Ingeniería de Sistemas — 05 de Julio 5:30 PM",
  },
  {
    img: "/IA.png",
    alt: "Seminario: Inteligencia Artificial para todo público — 05 de Julio 11:00 AM",
  },
];

export default function Seminarios() {
  return (
    <section id="seminarios" style={{ position: "relative", backgroundColor: "#254fc2", padding: "80px 24px", overflow: "hidden" }}>
      {/* Imagen de fondo glow-green-v */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/glow-green-v.png"
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "0",
          left: "0",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.4,
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      />

      {/* Rejillas 3D de Perspectiva con CSS */}
      <div className="perspective-grid-ceiling" aria-hidden="true" />
      <div className="perspective-grid-floor" aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <p style={{ color: "#00bf63", fontWeight: 800, fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "12px" }}>
            Seminarios
          </p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800, color: "#fff", lineHeight: 1.2, marginBottom: "16px" }}>
            Eventos cortos para explorar el mundo tech
          </h2>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "16px", lineHeight: 1.6, maxWidth: "560px", margin: "0 auto" }}>
            Sesiones en vivo a solo{" "}
            <span style={{ backgroundColor: "#00bf63", color: "#0f172a", padding: "4px 10px", borderRadius: "6px", fontWeight: 700, fontSize: "14px", display: "inline-block", margin: "0 4px", boxShadow: "0 2px 8px rgba(0,191,99,0.25)" }}>
              S/ 20
            </span>{" "}
            Asegura tu vacante antes de que vuelen, ¡los cupos son súper limitados!
          </p>
        </div>

        {/* Flyers */}
        <div
          className="seminarios-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "28px",
            alignItems: "stretch",
          }}
        >
          {seminarios.map((s) => (
            <a
              key={s.img}
              href="https://wa.me/51932927716?text=Hola%2C%20me%20gustar%C3%ADa%20solicitar%20informaci%C3%B3n%20sobre%20los%20seminarios"
              target="_blank"
              rel="noopener noreferrer"
              className="seminario-card"
              style={{
                display: "block",
                borderRadius: "16px",
                overflow: "hidden",
                backgroundColor: "#0d0d0d",
                boxShadow: "0 12px 32px rgba(0,0,0,0.25)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.img}
                alt={s.alt}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <a
            href="https://wa.me/51932927716?text=Hola%2C%20quiero%20reservar%20mi%20vacante%20para%20el%20seminario%20de%20PHA%20Edutech"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-seminarios-wa"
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
              boxShadow: "0 4px 16px rgba(0, 191, 99, 0.3)",
            }}
          >
            Reserva tu vacante
            <IconArrowRight size={16} className="arrow-icon" style={{ transition: "transform 0.2s ease" }} />
          </a>
        </div>
      </div>

      <style>{`
        .perspective-grid-floor {
          position: absolute;
          bottom: 0;
          left: -50%;
          width: 200%;
          height: 50%;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.18) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.18) 1.5px, transparent 1.5px);
          background-size: 50px 50px;
          transform: perspective(400px) rotateX(60deg);
          transform-origin: bottom center;
          z-index: 0;
          pointer-events: none;
          mask-image: linear-gradient(to top, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 100%);
          -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 100%);
        }
        .perspective-grid-ceiling {
          position: absolute;
          top: 0;
          left: -50%;
          width: 200%;
          height: 50%;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.18) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.18) 1.5px, transparent 1.5px);
          background-size: 50px 50px;
          transform: perspective(400px) rotateX(-60deg);
          transform-origin: top center;
          z-index: 0;
          pointer-events: none;
          mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 100%);
          -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 100%);
        }
        .seminario-card {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .seminario-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 48px rgba(15, 23, 42, 0.35) !important;
        }
        .btn-seminarios-wa {
          transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease !important;
          opacity: 1 !important;
        }
        .btn-seminarios-wa:hover {
          transform: scale(1.025) translateY(-1px);
          filter: brightness(1.15) !important;
          box-shadow: 0 8px 28px rgba(0, 191, 99, 0.5) !important;
          opacity: 1 !important;
        }
        .btn-seminarios-wa:hover .arrow-icon {
          transform: translateX(4px);
        }
        @media (max-width: 768px) {
          .seminarios-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
