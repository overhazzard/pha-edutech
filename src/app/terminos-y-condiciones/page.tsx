"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function TermsAndConditionsPage() {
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
              Términos y Condiciones
            </h1>
            <p style={{ color: "#475569", fontSize: "15px", margin: 0 }}>
              Última actualización: 6 de julio de 2026.
            </p>
          </div>

          {/* Terms content */}
          <div style={{ color: "#334155", fontSize: "15px", lineHeight: "1.7", display: "flex", flexDirection: "column", gap: "24px" }}>
            <p>
              Bienvenido a <strong>PHA Edutech</strong>. Al acceder a nuestro sitio web, registrarte en nuestros cursos, talleres o descargar nuestro material educativo gratuito (como ebooks o guías), aceptas cumplir y estar sujeto a los siguientes Términos y Condiciones. Si no estás de acuerdo con alguna parte, por favor abstente de utilizar nuestros servicios.
            </p>

            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", marginTop: "16px", marginBottom: "8px" }}>
              1. Matrículas e Inscripciones
            </h2>
            <p>
              Las inscripciones a los cursos presenciales o virtuales y los packs de talleres se coordinan a través de WhatsApp. El pago se efectúa mediante transferencia bancaria o monederos electrónicos autorizados de Perú (Yape, Plin, etc.). El cupo queda reservado únicamente tras el envío del comprobante de pago correspondiente y su respectiva validación por nuestro equipo.
            </p>

            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", marginTop: "16px", marginBottom: "8px" }}>
              2. Acceso y Uso del Material
            </h2>
            <p>
              Todos los recursos entregados durante las sesiones, grabaciones, presentaciones, código de repositorios y PDFs son propiedad exclusiva de PHA Edutech. El acceso es personal e intransferible. Queda estrictamente prohibida la redistribución, venta, copia o publicación del material en plataformas públicas sin la autorización expresa y por escrito de la academia.
            </p>

            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", marginTop: "16px", marginBottom: "8px" }}>
              3. Cancelaciones y Reembolsos
            </h2>
            <p>
              Debido a que proveemos acceso inmediato a recursos descargables y grabaciones desde el primer día, no se realizan devoluciones ni reembolsos de dinero una vez efectuada la matrícula y compartidos los accesos. Si por motivos de fuerza mayor el estudiante no puede asistir a las clases en vivo, mantendrá el acceso permanente a las grabaciones correspondientes.
            </p>

            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", marginTop: "16px", marginBottom: "8px" }}>
              4. Certificación
            </h2>
            <p>
              La emisión del certificado de participación digital está sujeta a la asistencia al curso o la entrega satisfactoria de los desafíos prácticos evaluados por el mentor dentro de los plazos establecidos.
            </p>

            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", marginTop: "16px", marginBottom: "8px" }}>
              5. Limitación de Responsabilidad
            </h2>
            <p>
              PHA Edutech no garantiza que el uso de los conocimientos adquiridos asegure de forma inmediata un puesto laboral o una calificación académica determinada. El éxito depende del esfuerzo, constancia y práctica individual del estudiante.
            </p>
          </div>

        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
