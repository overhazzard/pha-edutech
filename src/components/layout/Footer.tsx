"use client";

import { useForm, ValidationError } from "@formspree/react";

export default function Footer() {
  const [state, handleSubmit] = useForm("xqnqyjgw"); // Formspree newsletter integration ID
  return (
    <footer style={{ backgroundColor: "#0d0d0d", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "64px 24px 40px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", marginBottom: "48px" }}>

          {/* Brand */}
          <div>
            <p style={{ color: "#fafaf9", fontWeight: 700, fontSize: "18px", marginBottom: "12px" }}>PHA Edutech</p>
            <p style={{ color: "#bec4c7", fontSize: "14px", lineHeight: "1.7", maxWidth: "240px" }}>
              Academia de informática y tecnología para personas que quieren aprender desde 0, nos enfocamos en lo que no te enseña la universidad.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <p style={{ color: "#fafaf9", fontWeight: 600, fontSize: "14px", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Navegación</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[["#cursos", "Cursos"], ["#seminarios", "Seminarios"], ["#talleres", "Talleres"], ["#como-funciona", "Cómo funciona"], ["/faq", "Preguntas Frecuentes"]].map(([href, label]) => (
                <a key={href} href={href} style={{ color: "#bec4c7", fontSize: "14px", textDecoration: "none" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#fafaf9")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#bec4c7")}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Redes */}
          <div>
            <p style={{ color: "#fafaf9", fontWeight: 600, fontSize: "14px", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Redes sociales</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                ["https://instagram.com/pha.edutech", "Instagram"],
                ["https://tiktok.com/@pha.edutech", "TikTok"],
                ["https://facebook.com/phaedutech", "Facebook"],
              ].map(([href, label]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ color: "#bec4c7", fontSize: "14px", textDecoration: "none" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#fafaf9")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#bec4c7")}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div>
            <p style={{ color: "#fafaf9", fontWeight: 600, fontSize: "14px", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Contacto</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <a href="https://wa.me/51932927716" target="_blank" rel="noopener noreferrer"
                style={{ color: "#bec4c7", fontSize: "14px", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#00bf63")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#bec4c7")}>
                +51 932 927 716
              </a>
              <a href="mailto:pha.edutech@gmail.com"
                style={{ color: "#bec4c7", fontSize: "14px", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fafaf9")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#bec4c7")}>
                pha.edutech@gmail.com
              </a>
            </div>
          </div>

          {/* Boletín */}
          <div>
            <p style={{ color: "#fafaf9", fontWeight: 600, fontSize: "14px", marginBottom: "16px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Boletín</p>
            <p style={{ color: "#bec4c7", fontSize: "13px", lineHeight: "1.5", marginBottom: "14px" }}>
              Recibe guías de estudio, retos de código y novedades directamente en tu correo.
            </p>
            {state.succeeded ? (
              <p style={{ color: "#00bf63", fontSize: "13px", fontWeight: 600 }}>¡Gracias por suscribirte!</p>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Tu correo electrónico"
                  required
                  style={{
                    backgroundColor: "#141414",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "6px",
                    height: "38px",
                    padding: "0 12px",
                    color: "#fafaf9",
                    fontSize: "13px",
                    fontFamily: "var(--font-inter), sans-serif",
                    outline: "none",
                  }}
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} style={{ color: "#ff4a4a", fontSize: "11px" }} />
                <button
                  type="submit"
                  disabled={state.submitting}
                  style={{
                    backgroundColor: "#00bf63",
                    color: "#0d0d0d",
                    border: "none",
                    borderRadius: "6px",
                    height: "38px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "opacity 0.2s",
                    fontFamily: "var(--font-inter), sans-serif",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                >
                  {state.submitting ? "Enviando..." : "Suscribirse"}
                </button>
              </form>
            )}
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <p style={{ color: "#bec4c7", fontSize: "13px" }}>© {new Date().getFullYear()} PHA Edutech. Todos los derechos reservados.</p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a href="/politica-de-privacidad" style={{ color: "#bec4c7", fontSize: "13px", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fafaf9")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#bec4c7")}>
              Política de Privacidad
            </a>
            <span style={{ color: "rgba(255,255,255,0.15)", fontSize: "13px" }}>|</span>
            <a href="/terminos-y-condiciones" style={{ color: "#bec4c7", fontSize: "13px", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fafaf9")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#bec4c7")}>
              Términos y Condiciones
            </a>
          </div>
          <p style={{ color: "#bec4c7", fontSize: "13px" }}>Hecho con ❤️.</p>
        </div>
      </div>
    </footer>
  );
}
