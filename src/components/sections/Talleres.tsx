"use client";

import { useState } from "react";
import { IconBrandWhatsapp, IconChevronDown, IconCheck } from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";

const workshops = [
  {
    num: "01",
    title: "Construye tu REST API con Spring Boot",
    tags: ["Java 21", "Spring Boot 3", "Spring Security", "JWT", "JPA/Hibernate"],
    desc: "Diseña una API REST empresarial segura siguiendo buenas prácticas de la industria.",
  },
  {
    num: "02",
    title: "Frontend Profesional con Angular",
    tags: ["Angular 18/19", "TypeScript", "Signals", "RxJS", "Standalone Components"],
    desc: "Construye una interfaz modular y optimizada que consume y procesa datos de APIs REST reales.",
  },
  {
    num: "03",
    title: "Docker desde Cero",
    tags: ["Docker", "Docker Compose", "Multi-stage Builds", "DevOps"],
    desc: "Empaqueta tu aplicación y base de datos listas para desplegar con Docker Compose.",
  },
  {
    num: "04",
    title: "Fundamentos de Azure para Desarrolladores",
    tags: ["Azure App Service", "CI/CD GitHub Actions", "Cloud Deploy", "Producción"],
    desc: "Sube tu API y frontend a producción en Azure App Service con URL pública de forma segura.",
  },
  {
    num: "05",
    title: "Claude Code para Desarrolladores",
    tags: ["IA", "Claude Code CLI", "Productividad", "Automatización"],
    desc: "Acelera tus entregas y automatiza flujos complejos usando el agente CLI Claude Code.",
  },
  {
    num: "06",
    title: "Mejora tu CV y LinkedIn con IA",
    tags: ["IA", "Empleabilidad", "LinkedIn", "Filtros ATS"],
    desc: "Optimiza tu perfil técnico para destacar en los filtros de reclutamiento ATS.",
  },
  {
    num: "07",
    title: "Bases de Datos y SQL con IA",
    tags: ["PostgreSQL", "SQL DDL/DML", "Query Optimization", "IA"],
    desc: "Diseña modelos relacionales y escribe consultas complejas SQL usando modelos de IA.",
  },
];

export default function Talleres() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({ 6: true });
  // Default to selecting workshops 01, 02, and 03 (the classic Fullstack & DevOps pack)
  const [selectedIndices, setSelectedIndices] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
  });

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const toggleSelect = (index: number) => {
    setSelectedIndices((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const selectedCount = Object.values(selectedIndices).filter(Boolean).length;

  const getPriceInfo = (count: number) => {
    if (count === 0) {
      return {
        price: 0,
        originalPrice: 0,
        savings: 0,
        text: "Selecciona al menos 1 taller para cotizar tu pack personalizado.",
        label: "SIN SELECCIÓN",
      };
    }
    if (count === 1) {
      return {
        price: 25,
        originalPrice: 25,
        savings: 0,
        text: "¡Agrega 2 talleres más y llévate el pack de 3 por solo S/65! (Ahorras S/10)",
        label: "1 TALLER SELECCIONADO",
      };
    }
    if (count === 2) {
      return {
        price: 50,
        originalPrice: 50,
        savings: 0,
        text: "¡Agrega 1 taller más por solo S/15 y accede a la promo de 3 por S/65!",
        label: "2 TALLERES SELECCIONADOS",
      };
    }
    if (count === 3) {
      return {
        price: 65,
        originalPrice: 75,
        savings: 10,
        text: "¡Súper Promo de 3 talleres activada! Acceso completo con S/10 de descuento.",
        label: "PROMO ACTIVA (3 TALLERES)",
      };
    }
    if (count === 4) {
      return {
        price: 85,
        originalPrice: 100,
        savings: 15,
        text: "¡Pack de 4 talleres activado! Precio preferencial de S/85 (Ahorras S/15)",
        label: "PROMO ACTIVA (4 TALLERES)",
      };
    }
    if (count === 5) {
      return {
        price: 105,
        originalPrice: 125,
        savings: 20,
        text: "¡Pack de 5 talleres activado! Ahorro especial por volumen (Ahorras S/20)",
        label: "PROMO ACTIVA (5 TALLERES)",
      };
    }
    if (count === 6) {
      return {
        price: 120,
        originalPrice: 150,
        savings: 30,
        text: "¡Pack de 6 talleres activado! Ahorra S/30 llevando casi todo el stack.",
        label: "PROMO ACTIVA (6 TALLERES)",
      };
    }
    return {
      price: 135,
      originalPrice: 175,
      savings: 40,
      text: "¡Mega Pack Completo (7 talleres)! Ahorro extremo de S/40 para tu formación total.",
      label: "MEGA PACK (7 TALLERES)",
    };
  };

  const priceInfo = getPriceInfo(selectedCount);

  const buildWhatsAppLink = () => {
    const selectedItems = workshops
      .map((w, idx) => (selectedIndices[idx] ? w.title : null))
      .filter(Boolean) as string[];

    if (selectedItems.length === 0) {
      return "https://wa.me/51932927716?text=Hola%2C%20quiero%20conocer%20m%C3%A1s%20sobre%20los%20talleres%20de%20PHA%20Edutech.";
    }

    const baseText = `Hola Wilberd, quiero inscribirme a los talleres de PHA Edutech.`;
    const listText = `He seleccionado los siguientes talleres:\n` + selectedItems.map((title, i) => `• ${title}`).join("\n");
    const totalText = `\nTotal: S/${priceInfo.price}`;
    const descText = priceInfo.savings > 0 ? ` (¡Ahorro de S/${priceInfo.savings}!)` : "";

    const fullMessage = `${baseText}\n\n${listText}\n${totalText}${descText}`;
    return `https://wa.me/51932927716?text=${encodeURIComponent(fullMessage)}`;
  };

  return (
    <section id="talleres" style={{ backgroundColor: "#fafaf9", padding: "80px 24px", position: "relative" }}>
      <div style={{ maxWidth: "1140px", margin: "0 auto" }}>

        {/* Centered Header */}
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "12px", flexWrap: "wrap" }}>
            <span style={{ color: "#254fc2", fontWeight: 800, fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.15em" }}>
              {workshops.length} TALLERES DISPONIBLES
            </span>
          </div>
          <h2 style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "clamp(32px, 4.5vw, 48px)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: "16px" }}>
            Profundiza en el stack que el mercado pide
          </h2>
          <p style={{ color: "#475569", fontSize: "clamp(15px, 1.8vw, 17px)", lineHeight: 1.7, maxWidth: "800px", margin: "0 auto" }}>
            Elige los talleres que necesitas y arma tu pack:{" "}
            <span style={{ backgroundColor: "#475569", color: "#ffffff", padding: "3px 8px", borderRadius: "6px", fontWeight: 700, fontSize: "13px", display: "inline-block", margin: "0 2px", boxShadow: "0 2px 6px rgba(71,85,105,0.15)" }}>
              S/ 25
            </span>{" "}
            individual,{" "}
            <span style={{ backgroundColor: "#254fc2", color: "#ffffff", padding: "3px 8px", borderRadius: "6px", fontWeight: 700, fontSize: "13px", display: "inline-block", margin: "0 2px", boxShadow: "0 2px 6px rgba(37,79,194,0.15)" }}>
              S/ 65
            </span>{" "}
            por 3 talleres, o{" "}
            <span style={{ backgroundColor: "#00bf63", color: "#0d0d0d", padding: "3px 8px", borderRadius: "6px", fontWeight: 700, fontSize: "13px", display: "inline-block", margin: "0 2px", boxShadow: "0 2px 6px rgba(0,191,99,0.15)" }}>
              S/ 135
            </span>{" "}
            por el pack completo de 7.
          </p>
        </div>

        {/* Main 2-Column Grid */}
        <div className="talleres-layout-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "stretch" }}>

          {/* Left Column: Promo Card */}
          <div style={{ display: "flex", flexDirection: "column", height: "100%" }} className="talleres-sticky-col">
            <div style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "36px 32px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              boxShadow: "0 4px 20px rgba(15, 23, 42, 0.03)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              flex: 1,
            }} className="promo-card">
              <span style={{
                display: "inline-block",
                backgroundColor: selectedCount === 3 ? "#254fc2" : selectedCount === 7 ? "#10b981" : selectedCount === 0 ? "#94a3b8" : "#4f46e5",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "11px",
                padding: "4px 10px",
                borderRadius: "4px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "16px",
                fontFamily: "var(--font-inter), sans-serif",
                transition: "background-color 0.3s ease",
              }}>
                {selectedCount === 3 ? "RECOMENDADO" : selectedCount === 7 ? "MEGA PACK 🔥" : priceInfo.label}
              </span>

              <h3 style={{
                fontSize: "22px",
                fontWeight: 800,
                color: "#0f172a",
                marginBottom: "16px",
                fontFamily: "var(--font-inter), sans-serif",
              }}>
                {selectedCount === 0
                  ? "Arma tu Pack"
                  : selectedCount === 1
                    ? "1 taller en tu Pack"
                    : `${selectedCount} talleres en tu Pack`
                }
              </h3>

              {/* Price Area */}
              {selectedCount === 0 ? (
                <div style={{ width: "100%", marginBottom: "16px", fontFamily: "var(--font-inter), sans-serif" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                    <span style={{ fontSize: "36px", fontWeight: 900, color: "#0f172a", lineHeight: 1 }}>
                      S/0
                    </span>
                    <span style={{ color: "#475569", fontSize: "14px", fontWeight: 500 }}>
                      seleccionados
                    </span>
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "16px", fontFamily: "var(--font-inter), sans-serif", width: "100%" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                    <span style={{ fontSize: "44px", fontWeight: 900, color: "#0f172a", lineHeight: 1 }}>
                      S/{priceInfo.price}
                    </span>
                    {priceInfo.savings > 0 && (
                      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
                        <span style={{ textDecoration: "line-through", color: "#94a3b8", fontSize: "16px", fontWeight: 500 }}>
                          S/{priceInfo.originalPrice}
                        </span>
                        <span style={{ color: "#475569", fontSize: "11px", fontWeight: 500 }}>
                          precio regular
                        </span>
                      </div>
                    )}
                  </div>
                  {priceInfo.savings > 0 && (
                    <span style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#10b981",
                      backgroundColor: "#e6fdf4",
                      padding: "4px 8px",
                      borderRadius: "4px",
                      display: "inline-block",
                      alignSelf: "flex-start",
                      marginTop: "4px"
                    }}>
                      ¡Ahorras S/{priceInfo.savings}!
                    </span>
                  )}
                  {priceInfo.savings === 0 && (
                    <span style={{ color: "#475569", fontSize: "12px", fontWeight: 500 }}>
                      Precio regular (sin descuentos)
                    </span>
                  )}
                </div>
              )}

              {/* Savings and Info text */}
              <p style={{ color: "#475569", fontSize: "13.5px", lineHeight: "1.5", margin: "0 0 24px 0", fontFamily: "var(--font-inter), sans-serif" }}>
                {priceInfo.text}
              </p>

              {/* Benefits Bullet List */}
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px 0", display: "flex", flexDirection: "column", gap: "14px", color: "#475569", fontSize: "14px", width: "100%" }}>
                <li style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                  <span style={{ color: "#00bf63", fontWeight: 800 }}>✓</span> <span>Carpeta Drive con +50 recursos (libros, guías, docs)</span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                  <span style={{ color: "#00bf63", fontWeight: 800 }}>✓</span> <span>Repositorios de GitHub con código fuente</span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                  <span style={{ color: "#00bf63", fontWeight: 800 }}>✓</span> <span>Acceso ilimitado a las grabaciones</span>
                </li>
              </ul>

              {/* Action Button Container */}
              <div style={{ width: "100%", marginTop: "auto", paddingTop: "24px" }}>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-promo-wa"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    backgroundColor: selectedCount === 0 ? "#94a3b8" : "#00bf63",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "14px",
                    padding: "14px 20px",
                    borderRadius: "6px",
                    textDecoration: "none",
                    width: "100%",
                    boxSizing: "border-box",
                    pointerEvents: selectedCount === 0 ? "none" : "auto",
                    transition: "all 0.2s ease",
                  }}
                >
                  <IconBrandWhatsapp size={18} />
                  {selectedCount === 0 ? "Elige al menos 1 taller" : "Inscribirme al Pack"}
                </a>
                <p style={{ display: "block", textAlign: "center", margin: "16px 0 0 0", fontSize: "12px", color: "#94a3b8", fontFamily: "var(--font-inter), sans-serif" }}>
                  {selectedCount === 0 ? "Promo de 3 talleres por S/65." : "Precios: 1xS/25 | 3xS/65 | 7xS/135."}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Workshops Accordion */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
            <div style={{ borderTop: "1px solid #cbd5e1", width: "100%" }}>
              {workshops.map((workshop, idx) => {
                const isOpen = !!openIndices[idx];
                const isSelected = !!selectedIndices[idx];
                return (
                  <div key={workshop.title} style={{ borderBottom: "1px solid #cbd5e1" }}>

                    {/* Row Wrapper with Checkbox and Title */}
                    <div
                      className={`workshop-row ${isSelected ? "selected" : ""}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        padding: "20px 8px",
                        cursor: "pointer",
                        userSelect: "none",
                        transition: "all 0.2s ease",
                        borderLeft: "4px solid transparent",
                        marginLeft: "-8px",
                        marginRight: "-8px",
                        borderRadius: "4px",
                      }}
                    >
                      {/* Interactive Checkbox */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent accordion expansion
                          toggleSelect(idx);
                        }}
                        aria-label={`Seleccionar ${workshop.title}`}
                        style={{
                          background: "none",
                          padding: 0,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "24px",
                          height: "24px",
                          borderRadius: "6px",
                          border: isSelected ? "2px solid #254fc2" : "2px solid #cbd5e1",
                          backgroundColor: isSelected ? "#254fc2" : "transparent",
                          transition: "all 0.2s ease",
                          outline: "none",
                          flexShrink: 0,
                        }}
                      >
                        {isSelected && <IconCheck size={14} color="#ffffff" stroke={3} />}
                      </button>

                      {/* Header content clicking expands description */}
                      <div
                        onClick={() => toggleItem(idx)}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flex: 1,
                          height: "100%",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span style={{ color: "#475569", fontWeight: 600, fontSize: "14px", fontFamily: "var(--font-inter), sans-serif", width: "24px" }}>
                            {workshop.num}
                          </span>
                          <span style={{
                            color: isSelected ? "#254fc2" : "#0f172a",
                            fontWeight: 700,
                            fontSize: "15px",
                            fontFamily: "var(--font-inter), sans-serif",
                            transition: "color 0.2s ease",
                          }}>
                            {workshop.title}
                          </span>
                        </div>

                        <span style={{
                          color: "#254fc2",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginRight: "4px",
                          transition: "transform 0.25s ease",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)"
                        }}>
                          <IconChevronDown size={20} />
                        </span>
                      </div>

                    </div>

                    {/* Animated Description Body */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          style={{ overflow: "hidden" }}
                        >
                          <div style={{ paddingLeft: "48px", paddingBottom: "20px", paddingTop: "4px" }}>
                            <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6", marginBottom: "14px", margin: "0 0 14px 0", maxWidth: "620px" }}>
                              {workshop.desc}
                            </p>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                              {workshop.tags.map((tag) => (
                                <span
                                  key={tag}
                                  style={{
                                    fontSize: "11px",
                                    color: "#475569",
                                    backgroundColor: "#f1f5f9",
                                    border: "1px solid #e2e8f0",
                                    borderRadius: "4px",
                                    padding: "3px 8px",
                                    fontWeight: 600,
                                    fontFamily: "var(--font-inter), sans-serif",
                                  }}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .btn-promo-wa {
          transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease !important;
        }
        .btn-promo-wa:hover:not([style*="pointer-events: none"]) {
          background-color: #00a852 !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 191, 99, 0.25) !important;
        }
        .promo-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06) !important;
        }
        .workshop-row:hover {
          background-color: #f8fafc;
          border-left-color: #cbd5e1;
        }
        .workshop-row.selected {
          border-left-color: #254fc2;
          background-color: #f0f4ff;
        }
        .workshop-row.selected:hover {
          background-color: #e5edff;
        }
        @media (max-width: 900px) {
          .talleres-layout-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .talleres-sticky-col {
            position: relative !important;
            top: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}

