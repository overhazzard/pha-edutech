"use client";

import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookies-accepted");
    if (!accepted) {
      // Show banner after a tiny delay
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookies-accepted", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        left: "24px",
        right: "24px",
        maxWidth: "480px",
        backgroundColor: "rgba(13, 13, 13, 0.95)",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
        zIndex: 99999,
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        backdropFilter: "blur(12px)",
        margin: "0 auto",
      }}
      className="cookie-banner-anim"
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <p style={{ color: "#fafaf9", fontWeight: 700, fontSize: "15px", margin: 0, fontFamily: "var(--font-inter), sans-serif" }}>
          Control de Cookies
        </p>
        <p style={{ color: "#bec4c7", fontSize: "13px", lineHeight: "1.5", margin: 0, fontFamily: "var(--font-inter), sans-serif" }}>
          Utilizamos cookies propias y de terceros para analizar el tráfico web, optimizar la experiencia de usuario y realizar un seguimiento del rendimiento de campañas. Al continuar navegando, aceptas su uso.
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%" }}>
        <button
          onClick={handleAccept}
          style={{
            flex: 1,
            backgroundColor: "#00bf63",
            color: "#0d0d0d",
            border: "none",
            borderRadius: "6px",
            height: "36px",
            fontSize: "13px",
            fontWeight: 700,
            cursor: "pointer",
            transition: "opacity 0.2s",
            fontFamily: "var(--font-inter), sans-serif",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Aceptar
        </button>
        <a
          href="/politica-de-privacidad"
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: "6px",
            height: "36px",
            fontSize: "13px",
            color: "#bec4c7",
            textDecoration: "none",
            fontWeight: 500,
            transition: "background-color 0.2s, color 0.2s",
            fontFamily: "var(--font-inter), sans-serif",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)";
            e.currentTarget.style.color = "#fafaf9";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "#bec4c7";
          }}
        >
          Leer políticas
        </a>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .cookie-banner-anim {
          animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media (min-width: 520px) {
          #cookies-container {
            left: 24px !important;
            right: auto !important;
          }
        }
      `}</style>
    </div>
  );
}
