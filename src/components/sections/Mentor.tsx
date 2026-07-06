export default function Mentor() {
  return (
    <section style={{ position: "relative", backgroundColor: "#0d0d0d", padding: "80px 24px", overflow: "hidden" }}>
      {/* Brillo Blanco Radial en la base derecha para suavizar la transición */}
      <div
        className="base-glow"
        style={{
          position: "absolute",
          bottom: "-250px",
          right: "-150px",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 70%)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <div
        style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: "64px", alignItems: "center" }}
        className="mentor-grid"
      >
        {/* Foto */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", position: "relative" }} className="mentor-img">
          {/* Brillo Verde Trasero (Glow Aura) */}
          <div
            className="mentor-glow"
            style={{
              position: "absolute",
              bottom: "10%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "320px",
              height: "320px",
              background: "radial-gradient(circle, rgba(0, 191, 99, 0.16) 0%, rgba(0, 191, 99, 0) 70%)",
              zIndex: 0,
              pointerEvents: "none",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brazos.png"
            alt="Wilberd Espino — Fundador de PHA Edutech"
            className="mentor-avatar"
            style={{ width: "100%", maxWidth: "360px", height: "auto", objectFit: "contain", display: "block", position: "relative", zIndex: 1 }}
          />
        </div>

        {/* Content */}
        <div>
          <span
            style={{
              display: "inline-block",
              backgroundColor: "#00bf63",
              color: "#0d0d0d",
              fontWeight: 800,
              fontSize: "12px",
              padding: "4px 12px",
              borderRadius: "4px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "20px",
            }}
          >
            Tu mentor
          </span>

          <h2
            style={{
              fontSize: "clamp(20px, 2.8vw, 30px)",
              fontWeight: 800,
              color: "#fafaf9",
              lineHeight: 1.2,
              marginBottom: "20px",
            }}
          >
            ¿Quién te acompañará en este camino?
          </h2>

          <p style={{ color: "#bec4c7", fontSize: "15px", lineHeight: "1.7", marginBottom: "20px" }}>
            Soy <strong style={{ color: "#fafaf9" }}>Wilberd Espino</strong>, ingeniero y creador de PHA Edutech.
          </p>

          <p style={{ color: "#bec4c7", fontSize: "15px", lineHeight: "1.7", marginBottom: "20px" }}>
            Sé lo que es empezar desde cero, sin saber qué estudiar ni por dónde iniciar. Por eso{" "}
            <strong style={{ color: "#fafaf9" }}>fundé esta academia</strong>: con la metodología práctica y directa que a mí me hubiera gustado tener.
          </p>

          <p style={{ color: "#bec4c7", fontSize: "15px", lineHeight: "1.7", marginBottom: "32px" }}>
            Aquí no estarás solo. Te acompañaré paso a paso en las clases en vivo para resolver tus dudas y asegurar que realmente aprendas.
          </p>

          <div className="mentor-btn-wrapper">
            <a
              href="https://www.linkedin.com/in/wespinog"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-linkedin"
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
                boxShadow: "0 4px 12px rgba(0, 191, 99, 0.15)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 11.001-4.124 2.062 2.062 0 01-.001 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Conectar en LinkedIn
            </a>
          </div>
        </div>
      </div>

      <style>{`
        /* Animación de flotación para la imagen del mentor */
        @keyframes mentorFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        /* Animación de pulso para el brillo verde trasero */
        @keyframes glowPulse {
          0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.7; }
          50% { transform: translateX(-50%) scale(1.15); opacity: 1; }
        }

        /* Animación de pulso sutil para el brillo blanco de base */
        @keyframes baseGlowPulse {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }

        .base-glow {
          animation: baseGlowPulse 8s ease-in-out infinite;
        }

        .mentor-glow {
          animation: glowPulse 6s ease-in-out infinite;
        }

        .mentor-avatar {
          animation: mentorFloat 5s ease-in-out infinite;
          transition: transform 0.3s ease, filter 0.3s ease;
          filter: drop-shadow(0 0 16px rgba(0, 191, 99, 0.25));
        }

        .mentor-avatar:hover {
          filter: drop-shadow(0 0 28px rgba(0, 191, 99, 0.45));
        }

        .btn-linkedin {
          transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease !important;
        }
        .btn-linkedin:hover {
          transform: scale(1.025) translateY(-1px);
          filter: brightness(1.15) !important;
          box-shadow: 0 8px 24px rgba(0, 191, 99, 0.35) !important;
        }
        @media (max-width: 768px) {
          .mentor-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            text-align: center !important;
          }
          .mentor-img {
            order: -1 !important;
            margin-bottom: 8px !important;
          }
          .mentor-avatar {
            max-width: 260px !important;
          }
          .mentor-btn-wrapper {
            justify-content: center !important;
          }
        }
        .mentor-btn-wrapper {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: flex-start;
        }
      `}</style>
    </section>
  );
}
