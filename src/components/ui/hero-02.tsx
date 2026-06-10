/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import { IconBrandWhatsapp, IconArrowRight } from "@tabler/icons-react";
import { UserRound, Clock } from "lucide-react";

type IconSize = "sm" | "md" | "lg";

/* ─── Íconos inline ─── */
const ClaudeSVG = ({ className }: { className: string }) => (
  <svg className={className} preserveAspectRatio="xMidYMid" viewBox="0 0 256 257">
    <path fill="#D97757" d="m50.228 170.321 50.357-28.257.843-2.463-.843-1.361h-2.462l-8.426-.518-28.775-.778-24.952-1.037-24.175-1.296-6.092-1.297L0 125.796l.583-3.759 5.12-3.434 7.324.648 16.202 1.101 24.304 1.685 17.629 1.037 26.118 2.722h4.148l.583-1.685-1.426-1.037-1.101-1.037-25.147-17.045-27.22-18.017-14.258-10.37-7.713-5.25-3.888-4.925-1.685-10.758 7-7.713 9.397.649 2.398.648 9.527 7.323 20.35 15.75L94.817 91.9l3.889 3.24 1.555-1.102.195-.777-1.75-2.917-14.453-26.118-15.425-26.572-6.87-11.018-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0 82.05 1.426l4.472 3.888 6.61 15.101 10.694 23.786 16.591 32.34 4.861 9.592 2.592 8.879.973 2.722h1.685v-1.556l1.36-18.211 2.528-22.36 2.463-28.776.843-8.1 4.018-9.722 7.971-5.25 6.222 2.981 5.12 7.324-.713 4.73-3.046 19.768-5.962 30.98-3.889 20.739h2.268l2.593-2.593 10.499-13.934 17.628-22.036 7.778-8.749 9.073-9.657 5.833-4.601h11.018l8.1 12.055-3.628 12.443-11.342 14.388-9.398 12.184-13.48 18.147-8.426 14.518.778 1.166 2.01-.194 30.46-6.481 16.462-2.982 19.637-3.37 8.88 4.148.971 4.213-3.5 8.62-20.998 5.184-24.628 4.926-36.682 8.685-.454.324.519.648 16.526 1.555 7.065.389h17.304l32.21 2.398 8.426 5.574 5.055 6.805-.843 5.184-12.962 6.611-17.498-4.148-40.83-9.721-14-3.5h-1.944v1.167l11.666 11.406 21.387 19.314 26.767 24.887 1.36 6.157-3.434 4.86-3.63-.518-23.526-17.693-9.073-7.972-20.545-17.304h-1.36v1.814l4.73 6.935 25.017 37.59 1.296 11.536-1.814 3.76-6.481 2.268-7.13-1.297-14.647-20.544-15.1-23.138-12.185-20.739-1.49.843-7.194 77.448-3.37 3.953-7.778 2.981-6.48-4.925-3.436-7.972 3.435-15.749 4.148-20.544 3.37-16.333 3.046-20.285 1.815-6.74-.13-.454-1.49.194-15.295 20.999-23.267 31.433-18.406 19.702-4.407 1.75-7.648-3.954.713-7.064 4.277-6.286 25.47-32.405 15.36-20.092 9.917-11.6-.065-1.686h-.583L44.07 198.125l-12.055 1.555-5.185-4.86.648-7.972 2.463-2.593 20.35-13.999-.064.065Z"/>
  </svg>
);

const TeamsSVG = ({ className }: { className: string }) => (
  <svg className={className} fill="none" viewBox="4 4 36 38">
    <path fill="url(#t_a)" d="M22 20h12a6 6 0 0 1 6 6v10a6 6 0 0 1-12 0V26a6 6 0 0 0-6-6Z"/>
    <path fill="url(#t_b)" d="M8 24a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v12a6 6 0 0 0 6 6H18c-5.523 0-10-4.477-10-10v-8Z"/>
    <path fill="url(#t_c)" fillOpacity=".7" d="M8 24a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v12a6 6 0 0 0 6 6H18c-5.523 0-10-4.477-10-10v-8Z"/>
    <path fill="url(#t_d)" fillOpacity=".7" d="M8 24a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v12a6 6 0 0 0 6 6H18c-5.523 0-10-4.477-10-10v-8Z"/>
    <path fill="url(#t_e)" d="M33 18a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"/>
    <path fill="url(#t_f)" fillOpacity=".46" d="M33 18a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"/>
    <path fill="url(#t_g)" fillOpacity=".4" d="M33 18a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"/>
    <path fill="url(#t_h)" d="M18 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/>
    <path fill="url(#t_i)" fillOpacity=".6" d="M18 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/>
    <path fill="url(#t_j)" fillOpacity=".5" d="M18 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/>
    <rect width="16" height="16" x="4" y="23" fill="url(#t_k)" rx="3.25"/>
    <rect width="16" height="16" x="4" y="23" fill="url(#t_l)" fillOpacity=".7" rx="3.25"/>
    <path fill="#fff" d="M15.48 28.105h-2.448v7.466h-2.065v-7.466H8.52V26.43h6.96v1.676Z"/>
    <defs>
      <radialGradient id="t_a" cx="0" cy="0" r="1" gradientTransform="matrix(13.4784 0 0 33.2694 39.797 22.174)" gradientUnits="userSpaceOnUse"><stop stopColor="#A98AFF"/><stop offset=".14" stopColor="#8C75FF"/><stop offset=".565" stopColor="#5F50E2"/><stop offset=".9" stopColor="#3C2CB8"/></radialGradient>
      <radialGradient id="t_b" cx="0" cy="0" r="1" gradientTransform="matrix(12.1875 30.39997 -30.74442 12.3256 8.812 16.4)" gradientUnits="userSpaceOnUse"><stop stopColor="#85C2FF"/><stop offset=".69" stopColor="#7588FF"/><stop offset="1" stopColor="#6459FE"/></radialGradient>
      <linearGradient id="t_c" x1="20.594" x2="20.594" y1="18" y2="42" gradientUnits="userSpaceOnUse"><stop offset=".801" stopColor="#6864F6" stopOpacity="0"/><stop offset="1" stopColor="#5149DE"/></linearGradient>
      <radialGradient id="t_d" cx="0" cy="0" r="1" gradientTransform="rotate(113.326 8.093 17.645) scale(19.2186 15.4273)" gradientUnits="userSpaceOnUse"><stop stopColor="#BD96FF"/><stop offset=".687" stopColor="#BD96FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="t_e" cx="0" cy="0" r="1" gradientTransform="matrix(0 -10 12.6216 0 33 11.571)" gradientUnits="userSpaceOnUse"><stop offset=".268" stopColor="#6868F7"/><stop offset="1" stopColor="#3923B1"/></radialGradient>
      <radialGradient id="t_f" cx="0" cy="0" r="1" gradientTransform="matrix(5.47024 4.59847 -6.65117 7.91208 28.867 10.544)" gradientUnits="userSpaceOnUse"><stop offset=".271" stopColor="#A1D3FF"/><stop offset=".813" stopColor="#A1D3FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="t_g" cx="0" cy="0" r="1" gradientTransform="rotate(-41.658 32.118 -43.42) scale(8.51275 20.8824)" gradientUnits="userSpaceOnUse"><stop stopColor="#E3ACFD"/><stop offset=".816" stopColor="#9FA2FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="t_h" cx="0" cy="0" r="1" gradientTransform="matrix(0 -12 15.146 0 18 8.286)" gradientUnits="userSpaceOnUse"><stop offset=".268" stopColor="#8282FF"/><stop offset="1" stopColor="#3923B1"/></radialGradient>
      <radialGradient id="t_i" cx="0" cy="0" r="1" gradientTransform="rotate(40.052 -3.155 21.416) scale(8.57554 12.4035)" gradientUnits="userSpaceOnUse"><stop offset=".271" stopColor="#A1D3FF"/><stop offset=".813" stopColor="#A1D3FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="t_j" cx="0" cy="0" r="1" gradientTransform="rotate(-41.658 20.382 -26.516) scale(10.2153 25.0589)" gradientUnits="userSpaceOnUse"><stop stopColor="#E3ACFD"/><stop offset=".816" stopColor="#9FA2FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="t_k" cx="0" cy="0" r="1" gradientTransform="rotate(45 -25.763 16.328) scale(22.6274)" gradientUnits="userSpaceOnUse"><stop offset=".047" stopColor="#688EFF"/><stop offset=".947" stopColor="#230F94"/></radialGradient>
      <radialGradient id="t_l" cx="0" cy="0" r="1" gradientTransform="matrix(0 11.2 -13.0702 0 12 32.6)" gradientUnits="userSpaceOnUse"><stop offset=".571" stopColor="#6965F6" stopOpacity="0"/><stop offset="1" stopColor="#8F8FFF"/></radialGradient>
    </defs>
  </svg>
);

const TeamsMobileSVG = ({ className }: { className: string }) => (
  <svg className={className} fill="none" viewBox="4 4 36 38">
    <path fill="url(#tm_a)" d="M22 20h12a6 6 0 0 1 6 6v10a6 6 0 0 1-12 0V26a6 6 0 0 0-6-6Z"/>
    <path fill="url(#tm_b)" d="M8 24a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v12a6 6 0 0 0 6 6H18c-5.523 0-10-4.477-10-10v-8Z"/>
    <path fill="url(#tm_c)" fillOpacity=".7" d="M8 24a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v12a6 6 0 0 0 6 6H18c-5.523 0-10-4.477-10-10v-8Z"/>
    <path fill="url(#tm_d)" fillOpacity=".7" d="M8 24a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v12a6 6 0 0 0 6 6H18c-5.523 0-10-4.477-10-10v-8Z"/>
    <path fill="url(#tm_e)" d="M33 18a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"/>
    <path fill="url(#tm_f)" fillOpacity=".46" d="M33 18a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"/>
    <path fill="url(#tm_g)" fillOpacity=".4" d="M33 18a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"/>
    <path fill="url(#tm_h)" d="M18 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/>
    <path fill="url(#tm_i)" fillOpacity=".6" d="M18 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/>
    <path fill="url(#tm_j)" fillOpacity=".5" d="M18 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/>
    <rect width="16" height="16" x="4" y="23" fill="url(#tm_k)" rx="3.25"/>
    <rect width="16" height="16" x="4" y="23" fill="url(#tm_l)" fillOpacity=".7" rx="3.25"/>
    <path fill="#fff" d="M15.48 28.105h-2.448v7.466h-2.065v-7.466H8.52V26.43h6.96v1.676Z"/>
    <defs>
      <radialGradient id="tm_a" cx="0" cy="0" r="1" gradientTransform="matrix(13.4784 0 0 33.2694 39.797 22.174)" gradientUnits="userSpaceOnUse"><stop stopColor="#A98AFF"/><stop offset=".14" stopColor="#8C75FF"/><stop offset=".565" stopColor="#5F50E2"/><stop offset=".9" stopColor="#3C2CB8"/></radialGradient>
      <radialGradient id="tm_b" cx="0" cy="0" r="1" gradientTransform="matrix(12.1875 30.39997 -30.74442 12.3256 8.812 16.4)" gradientUnits="userSpaceOnUse"><stop stopColor="#85C2FF"/><stop offset=".69" stopColor="#7588FF"/><stop offset="1" stopColor="#6459FE"/></radialGradient>
      <linearGradient id="tm_c" x1="20.594" x2="20.594" y1="18" y2="42" gradientUnits="userSpaceOnUse"><stop offset=".801" stopColor="#6864F6" stopOpacity="0"/><stop offset="1" stopColor="#5149DE"/></linearGradient>
      <radialGradient id="tm_d" cx="0" cy="0" r="1" gradientTransform="rotate(113.326 8.093 17.645) scale(19.2186 15.4273)" gradientUnits="userSpaceOnUse"><stop stopColor="#BD96FF"/><stop offset=".687" stopColor="#BD96FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="tm_e" cx="0" cy="0" r="1" gradientTransform="matrix(0 -10 12.6216 0 33 11.571)" gradientUnits="userSpaceOnUse"><stop offset=".268" stopColor="#6868F7"/><stop offset="1" stopColor="#3923B1"/></radialGradient>
      <radialGradient id="tm_f" cx="0" cy="0" r="1" gradientTransform="matrix(5.47024 4.59847 -6.65117 7.91208 28.867 10.544)" gradientUnits="userSpaceOnUse"><stop offset=".271" stopColor="#A1D3FF"/><stop offset=".813" stopColor="#A1D3FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="tm_g" cx="0" cy="0" r="1" gradientTransform="rotate(-41.658 32.118 -43.42) scale(8.51275 20.8824)" gradientUnits="userSpaceOnUse"><stop stopColor="#E3ACFD"/><stop offset=".816" stopColor="#9FA2FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="tm_h" cx="0" cy="0" r="1" gradientTransform="matrix(0 -12 15.146 0 18 8.286)" gradientUnits="userSpaceOnUse"><stop offset=".268" stopColor="#8282FF"/><stop offset="1" stopColor="#3923B1"/></radialGradient>
      <radialGradient id="tm_i" cx="0" cy="0" r="1" gradientTransform="rotate(40.052 -3.155 21.416) scale(8.57554 12.4035)" gradientUnits="userSpaceOnUse"><stop offset=".271" stopColor="#A1D3FF"/><stop offset=".813" stopColor="#A1D3FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="tm_j" cx="0" cy="0" r="1" gradientTransform="rotate(-41.658 20.382 -26.516) scale(10.2153 25.0589)" gradientUnits="userSpaceOnUse"><stop stopColor="#E3ACFD"/><stop offset=".816" stopColor="#9FA2FF" stopOpacity="0"/></radialGradient>
      <radialGradient id="tm_k" cx="0" cy="0" r="1" gradientTransform="rotate(45 -25.763 16.328) scale(22.6274)" gradientUnits="userSpaceOnUse"><stop offset=".047" stopColor="#688EFF"/><stop offset=".947" stopColor="#230F94"/></radialGradient>
      <radialGradient id="tm_l" cx="0" cy="0" r="1" gradientTransform="matrix(0 11.2 -13.0702 0 12 32.6)" gradientUnits="userSpaceOnUse"><stop offset=".571" stopColor="#6965F6" stopOpacity="0"/><stop offset="1" stopColor="#8F8FFF"/></radialGradient>
    </defs>
  </svg>
);

const VercelSVG = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 256 222" preserveAspectRatio="xMidYMid">
    <path fill="#fff" d="m128 0 128 221.705H0z"/>
  </svg>
);

const GeminiSVG = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 296 298" fill="none">
    <mask id="g_a" width="296" height="298" x="0" y="0" maskUnits="userSpaceOnUse" style={{maskType:"alpha"}}>
      <path fill="#3186FF" d="M141.201 4.886c2.282-6.17 11.042-6.071 13.184.148l5.985 17.37a184.004 184.004 0 0 0 111.257 113.049l19.304 6.997c6.143 2.227 6.156 10.91.02 13.155l-19.35 7.082a184.001 184.001 0 0 0-109.495 109.385l-7.573 20.629c-2.241 6.105-10.869 6.121-13.133.025l-7.908-21.296a184 184 0 0 0-109.02-108.658l-19.698-7.239c-6.102-2.243-6.118-10.867-.025-13.132l20.083-7.467A183.998 183.998 0 0 0 133.291 26.28l7.91-21.394Z"/>
    </mask>
    <g mask="url(#g_a)">
      <g filter="url(#g_b)"><ellipse cx="163" cy="149" fill="#3689FF" rx="196" ry="159"/></g>
      <g filter="url(#g_c)"><ellipse cx="33.5" cy="142.5" fill="#F6C013" rx="68.5" ry="72.5"/></g>
      <g filter="url(#g_d)"><ellipse cx="19.5" cy="148.5" fill="#F6C013" rx="68.5" ry="72.5"/></g>
      <g filter="url(#g_e)"><path fill="#FA4340" d="M194 10.5C172 82.5 65.5 134.333 22.5 135L144-66l50 76.5Z"/></g>
      <g filter="url(#g_f)"><path fill="#FA4340" d="M190.5-12.5C168.5 59.5 62 111.333 19 112L140.5-89l50 76.5Z"/></g>
      <g filter="url(#g_g)"><path fill="#14BB69" d="M194.5 279.5C172.5 207.5 66 155.667 23 155l121.5 201 50-76.5Z"/></g>
      <g filter="url(#g_h)"><path fill="#14BB69" d="M196.5 320.5C174.5 248.5 68 196.667 25 196l121.5 201 50-76.5Z"/></g>
    </g>
    <defs>
      <filter id="g_b" width="464" height="390" x="-69" y="-46" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_69_17998" stdDeviation="18"/></filter>
      <filter id="g_c" width="265" height="273" x="-99" y="6" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_69_17998" stdDeviation="32"/></filter>
      <filter id="g_d" width="265" height="273" x="-113" y="12" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_69_17998" stdDeviation="32"/></filter>
      <filter id="g_e" width="299.5" height="329" x="-41.5" y="-130" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_69_17998" stdDeviation="32"/></filter>
      <filter id="g_f" width="299.5" height="329" x="-45" y="-153" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_69_17998" stdDeviation="32"/></filter>
      <filter id="g_g" width="299.5" height="329" x="-41" y="91" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_69_17998" stdDeviation="32"/></filter>
      <filter id="g_h" width="299.5" height="329" x="-39" y="132" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_69_17998" stdDeviation="32"/></filter>
    </defs>
  </svg>
);

type InlineIcon = "claude" | "teams" | "gemini" | "vercel";

/* ─── Íconos flotantes ─── */
const icons: {
  src: string | null;
  alt: string;
  style: React.CSSProperties;
  delay: string;
  size: IconSize;
  inline?: InlineIcon;
}[] = [
  {
    src: "https://svgl.app/library/python.svg",
    alt: "Python",
    style: { top: "18%", left: "28px" },
    delay: "0s",
    size: "lg",
  },
  {
    src: "https://svgl.app/library/javascript.svg",
    alt: "JavaScript",
    style: { top: "14%", left: "22%" },
    delay: "0.6s",
    size: "sm",
  },
  {
    src: "https://svgl.app/library/github_dark.svg",
    alt: "GitHub",
    style: { top: "14%", left: "38%" },
    delay: "1.2s",
    size: "md",
  },
  {
    src: "https://svgl.app/library/tailwindcss.svg",
    alt: "Tailwind CSS",
    style: { top: "16%", right: "28%" },
    delay: "0.3s",
    size: "md",
  },
  {
    src: "https://svgl.app/library/vscode.svg",
    alt: "VS Code",
    style: { top: "12%", right: "28px" },
    delay: "0.9s",
    size: "md",
  },
  {
    src: null,
    alt: "Claude",
    inline: "claude",
    style: { top: "42%", left: "52px" },
    delay: "1.5s",
    size: "md",
  },
  {
    src: "https://svgl.app/library/git.svg",
    alt: "Git",
    style: { top: "40%", right: "52px" },
    delay: "0.4s",
    size: "lg",
  },
  {
    src: "https://svgl.app/library/html5.svg",
    alt: "HTML5",
    style: { bottom: "18%", left: "28px" },
    delay: "1.1s",
    size: "sm",
  },
  {
    src: "https://svgl.app/library/cursor_dark.svg",
    alt: "Cursor IDE",
    style: { bottom: "24%", left: "24%" },
    delay: "0.7s",
    size: "lg",
  },
  {
    src: null,
    alt: "Microsoft Teams",
    inline: "teams",
    style: { bottom: "20%", right: "22%" },
    delay: "1.3s",
    size: "sm",
  },
  {
    src: null,
    alt: "Vercel",
    inline: "vercel",
    style: { bottom: "18%", right: "28px" },
    delay: "0.2s",
    size: "sm",
  },
  {
    src: null,
    alt: "Gemini",
    inline: "gemini",
    style: { top: "75%", left: "14%" },
    delay: "1.8s",
    size: "md",
  },
];

// +~18% respecto al tamaño anterior
const sizeMap = {
  sm: "h-[66px] w-[66px]",
  md: "h-[76px] w-[76px]",
  lg: "h-24 w-24",
};

const imgSizeMap = {
  sm: "h-8 w-8",
  md: "h-9 w-9",
  lg: "h-12 w-12",
};

const inlineMap: Record<InlineIcon, ({ className }: { className: string }) => React.ReactElement> = {
  claude: ClaudeSVG,
  teams: TeamsSVG,
  gemini: GeminiSVG,
  vercel: VercelSVG,
};

function FloatingIcon({
  src,
  alt,
  style,
  delay,
  size = "md",
  inline,
}: {
  src: string | null;
  alt: string;
  style: React.CSSProperties;
  delay: string;
  size?: IconSize;
  inline?: InlineIcon;
}) {
  const InlineSVG = inline ? inlineMap[inline] : null;
  return (
    <div
      className={`absolute ${sizeMap[size]} rounded-2xl shadow-xl flex items-center justify-center hidden lg:flex`}
      style={{ ...style, background: "#141414", border: "1px solid rgba(255,255,255,0.08)", animation: `heroFloat 4s ease-in-out infinite`, animationDelay: delay }}
    >
      {InlineSVG ? (
        <InlineSVG className={imgSizeMap[size]} />
      ) : (
        <img src={src!} alt={alt} className={imgSizeMap[size]} />
      )}
    </div>
  );
}

function useTypewriter(text: string, speed = 80, delay = 400) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, speed, delay]);
  return displayed;
}

export function HeroSection02() {
  const typedCero = useTypewriter("cero", 120, 600);
  return (
    <div
      className="relative overflow-hidden flex items-center justify-center pt-16 pb-10 lg:pt-24 lg:pb-[40px]"
      style={{
        backgroundImage: "url('/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >

      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-12px); }
        }
      `}</style>

      {/* Overlay sobre imagen de fondo */}
      <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ background: "rgba(0,0,0,0.85)", zIndex: 0 }} />

      {/* Glow central sutil */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(79,70,229,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Íconos flotantes */}
      {icons.map((icon) => (
        <FloatingIcon key={icon.alt} {...icon} />
      ))}

      {/* Contenido central */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto pt-16 pb-10 lg:pt-24 lg:pb-16">

        {/* Íconos móvil — solo visible en mobile */}
        <div className="flex lg:hidden items-center justify-center gap-3 mb-4">
          {[
            { src: null, alt: "Claude", inline: "claude" as InlineIcon },
            { src: "https://svgl.app/library/python.svg", alt: "Python", inline: undefined },
            { src: "https://svgl.app/library/cursor_dark.svg", alt: "Cursor", inline: undefined },
            { src: "https://svgl.app/library/github_dark.svg", alt: "GitHub", inline: undefined },
            { src: null, alt: "Teams", inline: "teams" as InlineIcon, mobile: true },
          ].map(({ src, alt, inline, mobile }) => {
            const InlineSVG = inline ? (mobile && inline === "teams" ? TeamsMobileSVG : inlineMap[inline]) : null;
            return (
              <div key={alt} className="h-12 w-12 rounded-xl flex items-center justify-center" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.08)" }}>
                {InlineSVG ? <InlineSVG className="h-7 w-7" /> : <img src={src!} alt={alt} className="h-7 w-7" />}
              </div>
            );
          })}
        </div>

        {/* Headline */}
        <h1 className="font-bold tracking-tight leading-tight mb-4 lg:mb-6 flex flex-col items-center">
          <span className="text-white text-4xl md:text-6xl lg:text-8xl lg:whitespace-nowrap">Aprende programación</span>
          <span className="relative text-white text-4xl md:text-6xl lg:text-8xl">
            desde <span className="text-white">{typedCero}<span className={`animate-pulse ${typedCero === "cero" ? "opacity-0" : "opacity-100"} transition-opacity duration-300`}>|</span></span>
            <span
              className="absolute left-0 bottom-0 h-[3px] w-full bg-[#4F46E5] origin-left"
              style={{ animation: "underlineGrow 0.6s ease-out 0.3s both" }}
            />
          </span>
        </h1>
        <style>{`
          @keyframes underlineGrow {
            from { transform: scaleX(0); }
            to   { transform: scaleX(1); }
          }
        `}</style>

        {/* Subtítulo */}
        <p className="text-sm md:text-base lg:text-lg text-[#6B7280] max-w-xl mb-6 lg:mb-10 leading-relaxed px-4 md:px-0">
          No necesitas experiencia, no necesitas un título, solo las ganas de ser diferente. <span className="text-white font-medium"> Tu futuro profesional empieza aquí.</span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
          <a
            href="https://wa.me/51932927716?text=Hola%2C%20quiero%20empezar%20en%20P.H.A%20EduTech"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#4F46E5] text-white font-bold rounded-[6px] px-8 h-14 text-base hover:opacity-90 transition-opacity shadow-[0_0_24px_rgba(79,70,229,0.4)] w-full max-w-[280px] mx-auto sm:mx-0 sm:w-auto sm:max-w-none"
          >
            <IconBrandWhatsapp size={20} />
            Empieza ahora
          </a>
          <a
            href="#courses"
            className="flex items-center justify-center gap-2 text-white rounded-[6px] px-8 h-14 text-base hover:border-white/20 transition-colors w-full max-w-[280px] mx-auto sm:mx-0 sm:w-auto sm:max-w-none" style={{ border: "1px solid rgba(255,255,255,0.12)" }}
          >
            Explorar Cursos
            <IconArrowRight size={18} />
          </a>
        </div>

        {/* Social proof */}
        <div className="mt-10 flex items-center gap-3 text-sm text-[#6B7280]">
          {/* Avatar único */}
          <div className="h-8 w-8 rounded-full bg-[#2a2a2a] border border-white/20 flex items-center justify-center shrink-0">
            <UserRound size={16} className="text-white" />
          </div>
          <span>+150 alumnos ya impulsaron su carrera con nosotros</span>
          {/* Separador */}
          <span className="px-1" style={{ color: "rgba(255,255,255,0.15)" }}>|</span>
          {/* Reloj + texto */}
          <div className="h-8 w-8 rounded-full bg-[#2a2a2a] border border-white/20 flex items-center justify-center shrink-0">
            <Clock size={16} className="text-white" />
          </div>
          <span>+200hrs de clases dictadas</span>
        </div>
      </div>
    </div>
  );
}
