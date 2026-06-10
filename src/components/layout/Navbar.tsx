/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import {
  Navbar,
  NavBody,
  NavbarButton,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
} from "@/components/ui/resizable-navbar";

const navItems = [
  { name: "¿Por qué P.H.A?",   link: "#why",         sectionId: "why"         },
  { name: "Cursos",             link: "#courses",      sectionId: "courses"     },
  { name: "Metodología",        link: "#methodology",  sectionId: "methodology" },
  { name: "FAQ",                link: "#faq",          sectionId: "faq"         },
];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
          else setActive((prev) => prev === id ? null : prev);
        },
        { threshold: 0.5 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return active;
}

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
  e.preventDefault();
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function NavbarPHA() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(navItems.map((i) => i.sectionId));

  return (
    <Navbar>
      {/* ── Desktop ── */}
      <NavBody>
        {/* Logo */}
        <a href="/" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="relative z-20 flex items-center gap-2 px-2 py-1">
          <img
            src="/favicon.png"
            alt="P.H.A EduTech"
            width={44}
            height={44}
            className="h-14 w-14 rounded-full object-cover border border-white/8"
          />
          <span className="font-bold text-white text-sm tracking-tight hidden xl:block">
            P.H.A EduTech
          </span>
        </a>

        {/* Links con indicador de color */}
        <div className="relative z-20 hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.link}
                href={item.link}
                onClick={(e) => scrollToSection(e, item.sectionId)}
                className="text-sm transition-colors duration-200"
                style={{
                  color: isActive ? "#ffffff" : "#6B7280",
                  fontWeight: isActive ? 500 : 400,
                }}
              >
                {item.name}
              </a>
            );
          })}
        </div>

        {/* CTA */}
        <div className="relative z-20 flex items-center gap-3">
          <NavbarButton
            href="https://wa.me/51932927716?text=Hola%2C%20quiero%20inscribirme%20en%20P.H.A%20EduTech"
            target="_blank"
            rel="noopener noreferrer"
            variant="cyan"
          >
            <IconBrandWhatsapp size={16} className="text-white" />
            <span className="text-white">Inscríbete</span>
          </NavbarButton>
        </div>
      </NavBody>

      {/* ── Mobile ── */}
      <MobileNav>
        <MobileNavHeader>
          <a href="/" className="flex items-center gap-2">
            <img
              src="/favicon.png"
              alt="P.H.A EduTech"
              width={40}
              height={40}
              className="h-9 w-9 rounded-full object-cover border border-white/8"
            />
            <span className="font-bold text-white text-sm">P.H.A EduTech</span>
          </a>
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          {navItems.map((item) => (
            <a
              key={item.link}
              href={item.link}
              onClick={(e) => { scrollToSection(e, item.sectionId); setIsMobileMenuOpen(false); }}
              className="w-full text-[#6B7280] hover:text-white transition-colors text-base font-medium py-1 border-b border-white/5 last:border-0"
            >
              {item.name}
            </a>
          ))}
          <NavbarButton
            href="https://wa.me/51932927716?text=Hola%2C%20quiero%20inscribirme%20en%20P.H.A%20EduTech"
            target="_blank"
            rel="noopener noreferrer"
            variant="cyan"
            className="w-full mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <IconBrandWhatsapp size={16} className="text-white" />
            <span className="text-white">Inscríbete por WhatsApp</span>
          </NavbarButton>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
