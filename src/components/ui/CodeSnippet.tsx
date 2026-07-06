"use client";

import { useState, useEffect } from "react";

export default function CodeSnippet() {
  const [activeTab, setActiveTab] = useState<"python" | "javascript">("python");

  return (
    <div
      style={{
        maxWidth: "580px",
        margin: "0 auto",
        backgroundColor: "#161616",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        borderRadius: "12px",
        boxShadow: "0 24px 48px rgba(0, 0, 0, 0.4)",
        overflow: "hidden",
        fontFamily: "'Courier New', Courier, monospace",
        textAlign: "left",
      }}
    >
      {/* Editor Window Title Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          backgroundColor: "#111111",
          borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        }}
      >
        {/* Window controls */}
        <div style={{ display: "flex", gap: "8px" }}>
          <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#ff5f56" }} />
          <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#ffbd2e" }} />
          <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#27c93f" }} />
        </div>

        {/* Tab buttons */}
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={() => setActiveTab("python")}
            style={{
              fontSize: "12px",
              color: activeTab === "python" ? "#00bf63" : "#8892b0",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              padding: "2px 8px",
              borderRadius: "4px",
              backgroundColor: activeTab === "python" ? "rgba(0, 191, 99, 0.05)" : "transparent",
              transition: "all 0.2s",
            }}
          >
            mi_algoritmo.py
          </button>
          <button
            onClick={() => setActiveTab("javascript")}
            style={{
              fontSize: "12px",
              color: activeTab === "javascript" ? "#3b82f6" : "#8892b0",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              padding: "2px 8px",
              borderRadius: "4px",
              backgroundColor: activeTab === "javascript" ? "rgba(59, 130, 246, 0.05)" : "transparent",
              transition: "all 0.2s",
            }}
          >
            app.js
          </button>
        </div>

        {/* Language Indicator */}
        <div style={{ fontSize: "11px", color: "rgba(255, 255, 255, 0.25)" }}>
          UTF-8
        </div>
      </div>

      {/* Editor Content */}
      <div style={{ padding: "20px", fontSize: "14px", lineHeight: "1.6", overflowX: "auto" }}>
        {activeTab === "python" ? (
          <pre style={{ margin: 0 }}>
            <code>
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>1  </span><span style={{ color: "#8892b0", fontStyle: "italic" }}># Tu primer paso en programación con PHA</span>{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>2  </span><span style={{ color: "#ff79c6" }}>def</span> <span style={{ color: "#50fa7b" }}>aprender_programacion</span>(estudiante):{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>3  </span>    academia = <span style={{ color: "#f1fa8c" }}>"PHA Edutech"</span>{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>4  </span>    soporte_whatsapp = <span style={{ color: "#f1fa8c" }}>"Activo 24/7"</span>{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>5  </span>    {"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>6  </span>    <span style={{ color: "#ff79c6" }}>if</span> estudiante[<span style={{ color: "#f1fa8c" }}>"miedo"</span>] == <span style={{ color: "#ff79c6" }}>True</span>:{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>7  </span>        <span style={{ color: "#ff79c6" }}>print</span>(<span style={{ color: "#f1fa8c" }}>"Empezamos desde absoluto cero."</span>){"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>8  </span>        estudiante[<span style={{ color: "#f1fa8c" }}>"miedo"</span>] = <span style={{ color: "#ff79c6" }}>False</span>{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>9  </span>    {"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>10 </span>    <span style={{ color: "#ff79c6" }}>print</span>(f<span style={{ color: "#f1fa8c" }}>"Guía real en {"{"}academia{"}"} con {"{"}soporte_whatsapp{"}"}"</span>){"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>11 </span>    <span style={{ color: "#ff79c6" }}>return</span> <span style={{ color: "#f1fa8c" }}>"¡Listo para crear tus propios programas!"</span>{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>12 </span>{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>13 </span>alumno_peru = &#123; <span style={{ color: "#f1fa8c" }}>"nombre"</span>: <span style={{ color: "#f1fa8c" }}>"Diego"</span>, <span style={{ color: "#f1fa8c" }}>"miedo"</span>: <span style={{ color: "#ff79c6" }}>True</span> &#125;{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>14 </span>aprender_programacion(alumno_peru)
            </code>
          </pre>
        ) : (
          <pre style={{ margin: 0 }}>
            <code>
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>1  </span><span style={{ color: "#8892b0", fontStyle: "italic" }}>// El camino del desarrollo web</span>{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>2  </span><span style={{ color: "#ff79c6" }}>const</span> <span style={{ color: "#50fa7b" }}>cursoWeb</span> = &#123;{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>3  </span>  nombre: <span style={{ color: "#f1fa8c" }}>"Desarrollo Web con IA"</span>,{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>4  </span>  duracion: <span style={{ color: "#f1fa8c" }}>"4 semanas"</span>,{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>5  </span>  proyectos: [<span style={{ color: "#f1fa8c" }}>"Portafolio"</span>, <span style={{ color: "#f1fa8c" }}>"App Interactiva"</span>],{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>6  </span>  clasesEnVivo: <span style={{ color: "#ff79c6" }}>true</span>,{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>7  </span>&#125;;{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>8  </span>{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>9  </span><span style={{ color: "#ff79c6" }}>function</span> <span style={{ color: "#50fa7b" }}>crearFuturo</span>(inscrito) &#123;{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>10 </span>  <span style={{ color: "#ff79c6" }}>if</span> (inscrito) &#123;{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>11 </span>    <span style={{ color: "#ff79c6" }}>return</span> <span style={{ color: "#f1fa8c" }}>`Construye tu primer sitio en {"${cursoWeb.duracion}"}`</span>;{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>12 </span>  &#125;{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>13 </span>&#125;{"\n"}
<span style={{ color: "rgba(255, 255, 255, 0.3)" }}>14 </span>console.log(crearFuturo(<span style={{ color: "#ff79c6" }}>true</span>));
            </code>
          </pre>
        )}
      </div>
    </div>
  );
}
