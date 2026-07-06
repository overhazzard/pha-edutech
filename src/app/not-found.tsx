"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#050505", padding: "120px 24px", minHeight: "75vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        
        {/* Glow behind */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(0, 191, 99, 0.1) 0%, transparent 70%)",
            filter: "blur(60px)",
            pointerEvents: "none",
            zIndex: 0,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />

        <div style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: "540px" }}>
          <p style={{ color: "#00bf63", fontWeight: 800, fontSize: "80px", margin: 0, fontFamily: "var(--font-inter), sans-serif", lineHeight: 1 }}>
            404
          </p>
          <h1 style={{ color: "#fafaf9", fontWeight: 800, fontSize: "clamp(24px, 4vw, 32px)", marginTop: "16px", marginBottom: "16px", fontFamily: "var(--font-inter), sans-serif" }}>
            Página no encontrada
          </h1>
          <p style={{ color: "#bec4c7", fontSize: "16px", lineHeight: "1.6", marginBottom: "32px", fontFamily: "var(--font-inter), sans-serif" }}>
            Lo sentimos, el enlace que intentas abrir no existe o ha sido movido. Verifica la dirección o regresa a nuestra página de inicio.
          </p>

          <a
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              backgroundColor: "#00bf63",
              color: "#0d0d0d",
              fontWeight: 700,
              fontSize: "15px",
              padding: "14px 28px",
              borderRadius: "8px",
              textDecoration: "none",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 191, 99, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Volver al inicio
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
