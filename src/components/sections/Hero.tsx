"use client";

import { useState, useEffect } from "react";
import { IconBrandWhatsapp, IconArrowRight } from "@tabler/icons-react";
import { UserRound, Clock } from "lucide-react";

function useTypewriterLoop(words: string[], speed = 100, delayBetween = 1800) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = words[currentWordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
      }, speed / 2);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullWord.slice(0, currentText.length + 1));
      }, speed);
    }

    if (!isDeleting && currentText === fullWord) {
      timer = setTimeout(() => setIsDeleting(true), delayBetween);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, speed, delayBetween]);

  return currentText;
}

export default function Hero() {
  const typedText = useTypewriterLoop(["desde cero", "en vivo", "sin rodeos", "con soporte 24/7"], 90, 1500);

  return (
    <section
      style={{
        position: "relative",
        backgroundColor: "#050505",
        padding: "100px 24px",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        minHeight: "750px",
      }}
    >
      <style>{`
        @keyframes underlineGrow {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes imgFloat {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }
        @media (max-width: 1024px) {
          .hero-split-grid {
            grid-template-columns: 1fr !important;
            text-align: center !important;
            gap: 48px !important;
          }
          .hero-split-left {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          .hero-buttons-container {
            justify-content: center !important;
          }
          .hero-social-proof {
            justify-content: center !important;
          }
        }
        .hero-buttons-container {
          justify-content: flex-start;
        }
        .hero-social-proof {
          justify-content: flex-start;
        }
        
        /* Micro-interacciones de Botones */
        .btn-primary-wa {
          transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease !important;
          opacity: 1 !important;
        }
        .btn-primary-wa:hover {
          transform: scale(1.03) translateY(-1px);
          filter: brightness(1.15) !important;
          box-shadow: 0 8px 32px rgba(0, 191, 99, 0.55) !important;
          opacity: 1 !important;
        }
        .btn-secondary-ebook {
          transition: border-color 0.2s ease, background-color 0.2s ease !important;
        }
        .btn-secondary-ebook:hover {
          border-color: rgba(255, 255, 255, 0.24) !important;
          background-color: rgba(255, 255, 255, 0.02) !important;
        }
        .btn-secondary-ebook:hover .arrow-icon {
          transform: translateX(4px);
        }
        .arrow-icon {
          transition: transform 0.2s ease !important;
        }
      `}</style>

      {/* Glow de Fondo */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "radial-gradient(circle at 75% 50%, rgba(59, 130, 246, 0.08) 0%, transparent 60%)",
          zIndex: 0,
        }}
      />

      {/* Brillo azul de fondo al final de la sección */}
      <img
        src="/glow.png"
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-120px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          minWidth: "2000px",
          height: "auto",
          opacity: 0.45,
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        <div
          className="hero-split-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: "64px",
            alignItems: "center",
          }}
        >
          {/* Columna Izquierda: Copy y CTA */}
          <div className="hero-split-left" style={{ display: "block" }}>
            <h1
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(36px, 4.8vw, 60px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                marginBottom: "24px",
                color: "#ffffff",
              }}
            >
              Aprende para crear<br />
              <span style={{ position: "relative", display: "inline-block", marginTop: "4px" }}>
                <span style={{ color: "#00bf63" }}>{typedText}<span className="animate-pulse">|</span></span>
                <span
                  aria-hidden
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: "-2px",
                    height: "3px",
                    width: "100%",
                    backgroundColor: "#00bf63",
                    transformOrigin: "left",
                    animation: "underlineGrow 0.6s ease-out 0.3s both",
                  }}
                />
              </span>
            </h1>

            <p
              style={{
                color: "#bec4c7",
                fontSize: "clamp(16px, 1.6vw, 18px)",
                lineHeight: "1.6",
                maxWidth: "520px",
                marginBottom: "36px",
              }}
            >
              ¿Sabías que la IA te ayuda a hacer las cosas de manera más sencilla? Nosotros también. Empieza a <strong style={{ color: "#ffffff", fontWeight: 700 }}>aprender para crear</strong> y da el impulso que tu carrera necesita.
            </p>

            <div
              className="hero-buttons-container"
              style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap",
                marginBottom: "40px",
                width: "100%",
              }}
            >
              <a
                href="https://wa.me/51932927716?text=Hola%2C%20quiero%20empezar%20mi%20camino%20en%20PHA%20Edutech"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-wa"
                style={{
                  backgroundColor: "#00bf63",
                  color: "#0d0d0d",
                  fontWeight: 700,
                  fontSize: "15px",
                  padding: "14px 28px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 0 20px rgba(0, 191, 99, 0.25)",
                }}
              >
                <IconBrandWhatsapp size={18} />
                Inscríbete por WhatsApp
              </a>
              <a
                href="https://wa.me/51932927716?text=Hola%2C%20vengo%20de%20la%20web%20y%20me%20gustaria%20obtener%20el%20ebook%20gratuito"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-ebook"
                style={{
                  border: "1.5px solid rgba(255,255,255,0.12)",
                  color: "#fafaf9",
                  fontWeight: 600,
                  fontSize: "15px",
                  padding: "14px 28px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Obtener Ebook Gratis
                <IconArrowRight size={16} className="arrow-icon" />
              </a>
            </div>

            {/* Social Proof */}
            <div
              className="hero-social-proof"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "24px",
                flexWrap: "wrap",
                color: "#8892b0",
                fontSize: "13px",
                fontWeight: 500,
                borderTop: "1px solid rgba(255,255,255,0.06)",
                paddingTop: "24px",
                maxWidth: "480px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ height: "30px", width: "30px", borderRadius: "50%", backgroundColor: "#141414", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <UserRound size={13} className="text-white" />
                </div>
                <span>+150 alumnos capacitados</span>
              </div>

              <span style={{ color: "rgba(255,255,255,0.08)" }}>|</span>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ height: "30px", width: "30px", borderRadius: "50%", backgroundColor: "#141414", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Clock size={13} className="text-white" />
                </div>
                <span>Clases en vivo y soporte 24/7</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Imagen del Certificado con efecto flotante */}
          <div style={{ position: "relative", width: "100%", display: "flex", justifyContent: "center", alignItems: "center", minHeight: "440px" }}>
            {/* Glow Aura Verde tras el Certificado */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                width: "350px",
                height: "350px",
                background: "radial-gradient(circle, rgba(0, 191, 99, 0.16) 0%, transparent 70%)",
                filter: "blur(45px)",
                pointerEvents: "none",
                zIndex: 0,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />

            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "480px",
                animation: "imgFloat 5s ease-in-out infinite",
                zIndex: 3,
              }}
            >
              {/* Certificado Imagen Principal */}
              <img
                src="/certificado-participacion.png"
                alt="Certificado de Participación Oficial — PHA Edutech"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "8px",
                  boxShadow: "0 20px 48px rgba(0,0,0,0.55), 0 0 30px rgba(0,191,99,0.08)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  transform: "rotate(-2deg)",
                  transition: "transform 0.3s ease",
                }}
                className="hover:scale-102 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
