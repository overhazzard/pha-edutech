"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#ffffff", padding: "100px 24px 120px", minHeight: "80vh" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", fontFamily: "var(--font-inter), sans-serif" }}>
          
          {/* Header */}
          <div style={{ textAlign: "left", marginBottom: "48px", borderBottom: "1px solid #cbd5e1", paddingBottom: "24px" }}>
            <p style={{ color: "#254fc2", fontWeight: 800, fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "12px" }}>
              Legales
            </p>
            <h1 style={{ fontSize: "clamp(32px, 4vw, 44px)", fontWeight: 800, color: "#0f172a", letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: "16px" }}>
              Política de Privacidad
            </h1>
            <p style={{ color: "#475569", fontSize: "15px", margin: 0 }}>
              Última actualización: 6 de julio de 2026.
            </p>
          </div>

          {/* Policy content */}
          <div style={{ color: "#334155", fontSize: "15px", lineHeight: "1.7", display: "flex", flexDirection: "column", gap: "24px" }}>
            <p>
              En <strong>PHA Edutech</strong> nos tomamos muy en serio la privacidad de nuestros estudiantes y visitantes. Esta Política de Privacidad describe cómo recopilamos, utilizamos, almacenamos y protegemos tus datos personales cuando interactúas con nuestro sitio web y te registras en nuestros cursos y talleres.
            </p>

            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", marginTop: "16px", marginBottom: "8px" }}>
              1. Información que recopilamos
            </h2>
            <p>
              Recopilamos información personal básica necesaria para proveer nuestros servicios educativos y coordinar las matrículas, incluyendo:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <li><strong>Datos de contacto:</strong> Nombre completo, correo electrónico, número de teléfono (WhatsApp).</li>
              <li><strong>Datos de navegación:</strong> Dirección IP, páginas visitadas y comportamiento de navegación recopilado de forma anónima mediante cookies con fines analíticos.</li>
            </ul>

            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", marginTop: "16px", marginBottom: "8px" }}>
              2. Uso de los datos recopilados
            </h2>
            <p>
              Los datos que nos proporcionas se utilizan estrictamente para:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <li>Coordinar las inscripciones y enviar los accesos a las clases en vivo y grabaciones.</li>
              <li>Brindar soporte técnico y pedagógico durante el desarrollo de los programas académicos.</li>
              <li>Enviar el ebook gratuito solicitado y mantenerte informado sobre nuevas convocatorias, ofertas y recursos de PHA Edutech (puedes darte de baja en cualquier momento).</li>
            </ul>

            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", marginTop: "16px", marginBottom: "8px" }}>
              3. Protección y Almacenamiento
            </h2>
            <p>
              Tus datos se almacenan en servidores seguros y bases de datos con acceso restringido. PHA Edutech no vende, alquila ni comparte tu información personal con terceras empresas bajo ningún concepto, excepto por requerimientos legales explícitos.
            </p>

            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", marginTop: "16px", marginBottom: "8px" }}>
              4. Tus Derechos
            </h2>
            <p>
              De acuerdo con la Ley N° 29733 (Ley de Protección de Datos Personales en Perú), tienes derecho a acceder, rectificar, cancelar u oponerte al tratamiento de tus datos personales enviando una solicitud directa por correo electrónico a <code>pha.edutech@gmail.com</code>.
            </p>

            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", marginTop: "16px", marginBottom: "8px" }}>
              5. Cambios en esta política
            </h2>
            <p>
              Nos reservamos el derecho de modificar esta política para adaptarla a novedades legislativas o comerciales. Te recomendamos revisarla periódicamente.
            </p>
          </div>

        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
