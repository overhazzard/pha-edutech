export default function CTAFinal() {
  return (
    <section
      style={{
        backgroundColor: "#000000",
        padding: "96px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circles */}
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-80px", left: "-80px", width: "320px", height: "320px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", bottom: "-100px", right: "-60px", width: "400px", height: "400px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "600px", height: "600px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.03)" }} />
      </div>

      <div
        style={{ position: "relative", maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}
        className="ebook-grid"
      >
        {/* Portada ebook */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }} className="ebook-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/ebook.png"
            alt="¿Cómo sobrevivir a la universidad? — Ebook de PHA Edutech"
            style={{ width: "100%", maxWidth: "260px", height: "auto", objectFit: "contain", display: "block", borderRadius: "8px", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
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
            Gratis
          </span>

          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              color: "#fafaf9",
              lineHeight: 1.15,
              marginBottom: "16px",
            }}
          >
            ¿Cómo sobrevivir a la universidad?
          </h2>

          <p style={{ color: "#bec4c7", fontSize: "16px", lineHeight: "1.7", marginBottom: "32px" }}>
            Una guía honesta para estudiantes de ingeniería y carreras tech. Estrategias reales para no morir en el intento.
          </p>

          <a
            href="https://wa.me/51932927716"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: "#00bf63",
              color: "#0d0d0d",
              fontWeight: 700,
              fontSize: "16px",
              padding: "16px 32px",
              borderRadius: "8px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Descargar gratis
          </a>
        </div>
      </div>

      {/* Brillo blanco de fondo al final de la sección */}
      <img
        src="/glow-white.png"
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
          opacity: 0.3,
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 0,
        }}
      />

      <style>{`
        @media (max-width: 768px) {
          .ebook-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            text-align: center !important;
          }
          .ebook-img {
            order: -1 !important;
            margin-bottom: 12px !important;
          }
          .ebook-img img {
            max-width: 200px !important;
            margin: 0 auto !important;
          }
        }
      `}</style>
    </section>
  );
}
