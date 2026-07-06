"use client";

const steps = [
  { num: "01", title: "Elige tu especialidad", desc: "Elige la ruta que quieres dominar hoy para empezar a crear." },
  { num: "02", title: "Separa tu vacante", desc: "Mándanos un mensaje por WhatsApp y asegura tu cupo al toque en minutos." },
  { num: "03", title: "Conéctate en vivo", desc: "Entra a las clases online y avanza paso a paso con el apoyo directo del mentor." },
  { num: "04", title: "Crea y certifícate", desc: "Construye proyectos reales para tu portafolio y acredita tus nuevas habilidades." },
];

export default function Methodology() {
  return (
    <section id="como-funciona" style={{ backgroundColor: "#fafaf9", padding: "80px 24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "56px", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "clamp(32px, 4.5vw, 48px)", fontWeight: 800, color: "#0f172a", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
            Proceso de Inscripción
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="como-row" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "32px", position: "relative" }}>

          {steps.map((step) => (
            <div key={step.num} className="step-container" style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
                <span
                  className="step-badge"
                  style={{
                    position: "relative",
                    zIndex: 2,
                    flexShrink: 0,
                    width: "48px",
                    height: "48px",
                    backgroundColor: "#ffffff",
                    border: "1px solid #cbd5e1",
                    color: "#254fc2",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: "16px",
                    marginBottom: "20px",
                    boxShadow: "0 2px 8px rgba(15,23,42,0.03)",
                  }}
                >
                  {step.num}
                </span>
                <p style={{ fontWeight: 700, fontSize: "16px", color: "#0f172a", marginBottom: "8px" }}>
                  {step.title}
                </p>
                <p style={{ color: "#475569", fontSize: "13px", lineHeight: "1.6", margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .step-badge {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease !important;
        }
        .step-container:hover .step-badge {
          transform: translateY(-2px) scale(1.05);
          border-color: #254fc2 !important;
          box-shadow: 0 4px 12px rgba(37,79,194,0.15) !important;
        }
        @media (max-width: 900px) {
          .como-row { grid-template-columns: repeat(2, 1fr) !important; gap: 40px 24px !important; }
          .como-line { display: none !important; }
        }
        @media (max-width: 540px) {
          .como-row { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
