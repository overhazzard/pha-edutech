import { IconMail } from "@tabler/icons-react";

const navLinks = [
  { href: "#",       label: "Inicio" },
  { href: "#why",        label: "¿Por qué PHA?" },
  { href: "#courses",    label: "Cursos" },
  { href: "#methodology",        label: "Metodología" },
  { href: "#faq",        label: "FAQ" },
];

const courseLinks = [
  { href: "#courses", label: "Desarrollo Web con IA" },
  { href: "#courses", label: "Python Fundamentals" },
  { href: "#courses", label: "Lógica de programación" },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#0A0A0A] pt-14 pb-0" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          {/* Brand col */}
          <div>
            <a href="/" className="flex items-center gap-2 mb-4">
              <img
                src="/favicon.png"
                alt="P.H.A EduTech"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover border border-white/8"
              />
              <span className="font-bold text-white text-sm tracking-tight">
                P.H.A EduTech
              </span>
            </a>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              Academia de tecnología peruana. Formamos personas desde cero en programación
              con clases en vivo y acompañamiento cercano.
            </p>
          </div>

          {/* Navigation col */}
          <div>
            <div className="text-[#6B7280] text-xs font-bold uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-space-mono)" }}>
              Navegación
            </div>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <a
                  key={l.href + l.label}
                  href={l.href}
                  className="text-sm text-[#6B7280] hover:text-white transition-colors duration-200"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Courses col */}
          <div>
            <div className="text-[#6B7280] text-xs font-bold uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-space-mono)" }}>
              Cursos
            </div>
            <div className="flex flex-col gap-2.5">
              {courseLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-sm text-[#6B7280] hover:text-white transition-colors duration-200"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact col */}
          <div>
            <div className="text-[#6B7280] text-xs font-bold uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-space-mono)" }}>
              Contacto
            </div>
            <a
              href="https://wa.me/51932927716"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#ffffff] hover:opacity-80 transition-opacity"
            >
              +51 932 927 716
            </a>
            <p className="text-xs text-[#6B7280] mt-1.5 mb-3">Escríbenos para más info</p>
            <a
              href="mailto:phae.edutech@gmail.com"
              className="flex items-center gap-1.5 text-sm text-[#6B7280] hover:text-white transition-colors duration-200"
            >
              <IconMail size={16} />
              phae.edutech@gmail.com
            </a>
          </div>

        </div>

        <div className="py-5 text-center text-xs text-[#6B7280]" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", fontFamily: "var(--font-space-mono)" }}>
          © 2025 P.H.A EduTech. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
