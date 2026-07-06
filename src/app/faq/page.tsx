"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const faqs = [
  {
    q: "¿Necesito experiencia previa para inscribirme?",
    a: "No. Nuestros cursos están diseñados para comenzar completamente desde cero. Lo único que necesitas es una computadora, conexión a internet y ganas de aprender.",
  },
  {
    q: "¿Las clases son en vivo o grabadas?",
    a: "Las clases principales son 100% en vivo a través de Zoom. De esta forma puedes preguntar al mentor en tiempo real. Además, todas las sesiones se graban y se suben a tu aula virtual el mismo día para que puedas repasarlas.",
  },
  {
    q: "¿Cómo es el proceso de inscripción?",
    a: "Es muy simple. Haz clic en cualquiera de los botones de WhatsApp de la web, indícanos qué curso o pack de talleres te interesa, y te guiaremos con los métodos de pago disponibles para asegurar tu vacante de inmediato.",
  },
  {
    q: "¿Entregan certificado de participación?",
    a: "Sí. Al finalizar tu programa académico y presentar tus proyectos prácticos correspondientes, emitimos un certificado digital firmado por PHA Edutech que acredita tus horas de formación técnica.",
  },
  {
    q: "¿Qué pasa si tengo dudas fuera del horario de clase?",
    a: "Contamos con un canal de soporte 24/7 en WhatsApp. Puedes enviar capturas de pantalla de tus errores y el mentor o los tutores te responderán lo antes posible para ayudarte a resolverlos.",
  },
  {
    q: "¿Tienen algún límite de edad?",
    a: "No. Tenemos estudiantes universitarios, escolares y profesionales que buscan reconvertirse tecnológicamente. La metodología está adaptada para que cualquier persona pueda aprender sin importar su edad.",
  },
];

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#ffffff", padding: "100px 24px 120px", minHeight: "80vh" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          
          {/* Header */}
          <div style={{ textAlign: "left", marginBottom: "72px", borderBottom: "1px solid #cbd5e1", paddingBottom: "32px" }}>
            <p style={{ color: "#254fc2", fontWeight: 800, fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "12px" }}>
              Soporte y Respuestas
            </p>
            <h1 style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 800, color: "#0f172a", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "20px" }}>
              Preguntas Frecuentes
            </h1>
            <p style={{ color: "#475569", fontSize: "17px", lineHeight: "1.6", maxWidth: "600px", margin: 0 }}>
              Aquí encontrarás respuestas claras sobre nuestra metodología de enseñanza, el soporte diario y los detalles de inscripción.
            </p>
          </div>

          {/* Grid Layout (2 columns of questions) */}
          <div className="faq-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px 64px" }}>
            {faqs.map((faq, index) => (
              <div key={index} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#0f172a", fontFamily: "var(--font-inter), sans-serif", margin: 0, lineHeight: "1.4" }}>
                  {faq.q}
                </h3>
                <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6", margin: 0 }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

        </div>
      </main>
      <Footer />
      <WhatsAppButton />

      <style>{`
        @media (max-width: 768px) {
          .faq-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </>
  );
}
