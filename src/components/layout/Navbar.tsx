"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 100, backgroundColor: "#0d0d0d", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>

        <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="PHA Edutech" style={{ height: "44px", width: "auto", display: "block" }} />
          <span style={{ color: "#fafaf9", fontWeight: 700, fontSize: "17px", letterSpacing: "0.02em" }}>PHA Edutech</span>
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: "24px" }} className="pha-nav-links">
          <NavLink href="#cursos">Cursos</NavLink>
          <NavLink href="#seminarios">Seminarios</NavLink>
          <NavLink href="#talleres">Talleres</NavLink>
          <NavLink href="#como-funciona">Cómo funciona</NavLink>
          <a href="https://wa.me/51932927716" target="_blank" rel="noopener noreferrer"
            style={{ backgroundColor: "#00bf63", color: "#0d0d0d", fontWeight: 700, fontSize: "14px", padding: "10px 20px", borderRadius: "6px", textDecoration: "none" }}>
            Inscríbete
          </a>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="pha-hamburger"
          style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", display: "none", flexDirection: "column", gap: "5px" }}
          aria-label="Menú">
          <span style={{ display: "block", width: "24px", height: "2px", backgroundColor: "#fafaf9", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none", transition: "transform 0.2s" }} />
          <span style={{ display: "block", width: "24px", height: "2px", backgroundColor: "#fafaf9", opacity: menuOpen ? 0 : 1, transition: "opacity 0.2s" }} />
          <span style={{ display: "block", width: "24px", height: "2px", backgroundColor: "#fafaf9", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none", transition: "transform 0.2s" }} />
        </button>
      </div>

      {menuOpen && (
        <div style={{ backgroundColor: "#0d0d0d", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "16px 24px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {["#cursos|Cursos", "#seminarios|Seminarios", "#talleres|Talleres", "#como-funciona|Cómo funciona"].map((item) => {
            const [href, label] = item.split("|");
            return (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}
                style={{ color: "#bec4c7", fontSize: "16px", textDecoration: "none", paddingBottom: "8px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {label}
              </a>
            );
          })}
          <a href="https://wa.me/51932927716" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}
            style={{ backgroundColor: "#00bf63", color: "#0d0d0d", fontWeight: 700, fontSize: "15px", padding: "12px 20px", borderRadius: "6px", textDecoration: "none", textAlign: "center", marginTop: "8px" }}>
            Inscríbete
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .pha-nav-links { display: none !important; }
          .pha-hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} style={{ color: "#bec4c7", fontSize: "14px", textDecoration: "none" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#fafaf9")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "#bec4c7")}>
      {children}
    </a>
  );
}
