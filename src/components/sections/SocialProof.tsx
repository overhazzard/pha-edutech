const stats = [
  { value: "+150", label: "personas capacitadas" },
  { value: "3", label: "cursos disponibles" },
  { value: "20+", label: "alumnos activos" },
];

export default function SocialProof() {
  return (
    <section style={{ backgroundColor: "#fafaf9", borderBottom: "1px solid #e5e7eb", padding: "48px 24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px", textAlign: "center" }} className="stats-grid">
        {stats.map((s) => (
          <div key={s.value}>
            <p style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 800, color: "#0d0d0d", lineHeight: 1 }}>{s.value}</p>
            <p style={{ color: "#6b7280", fontSize: "15px", marginTop: "8px" }}>{s.label}</p>
          </div>
        ))}
      </div>
      <style>{`
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
