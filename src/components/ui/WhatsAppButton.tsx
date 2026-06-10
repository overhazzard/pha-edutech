"use client";

import { useState, useEffect, useRef } from "react";
import { IconBrandWhatsapp, IconDots, IconBrandFacebook, IconBrandTiktok, IconBrandInstagram } from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";

const socialLinks = [
  { Icon: IconBrandFacebook, href: "https://facebook.com/phaedutech",  label: "Facebook" },
  { Icon: IconBrandTiktok,   href: "https://tiktok.com/@pha.edutech",   label: "TikTok" },
  { Icon: IconBrandInstagram,href: "https://instagram.com/pha.edutech", label: "Instagram" },
];

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2">

      {/* Social icons — appear above toggle */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {socialLinks.map(({ Icon, href, label }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-200"
                style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.08)" }}
                initial={{ opacity: 0, scale: 0, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0, y: 10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: i * 0.05 }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "#ffffff";
                  el.style.borderColor = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "#141414";
                  el.style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                <Icon size={20} className="text-white transition-colors duration-200" />
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label="Redes sociales"
        className="group w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200"
        style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.08)" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.6, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = "#ffffff";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.08)";
        }}
      >
        <IconDots
          size={20}
          className={`transition-colors duration-200 ${open ? "text-[#ffffff]" : "text-white"}`}
        />
      </motion.button>

      {/* WhatsApp button — sin cambios */}
      <motion.a
        href="https://wa.me/51932927716"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200 shadow-lg"
        style={{ background: "#4F46E5", boxShadow: "0 0 20px rgba(79,70,229,0.4)" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <IconBrandWhatsapp size={22} />
      </motion.a>

    </div>
  );
}
