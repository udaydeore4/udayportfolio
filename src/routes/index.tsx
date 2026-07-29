import { createFileRoute } from "@tanstack/react-router";
import CrowdCanvas from "@/components/CrowdCanvas";
import DesignedByCard from "@/components/DesignedByCard";
import PrintingPress from "@/components/PrintingPress";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useMotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Uday Deore — Software Engineer, Full-Stack & AI Developer" },
      { name: "description", content: "I build full-stack products, AI-driven tools and secure software. Computer Engineering graduate based in Nashik, India." },
      { property: "og:title", content: "Uday Deore — Software Engineer, Full-Stack & AI Developer" },
      { property: "og:description", content: "Full-stack, AI and cybersecurity work by Uday Deore." },
    ],
  }),
});

const skills = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "Firebase", "REST APIs", "Cloudinary"],
  "AI & Data": ["AI Generalist", "Prompt Engineering", "Generative AI", "LLM Applications", "Data Analysis", "Data Preprocessing", "Machine Learning Basics"],
  Cybersecurity: ["Splunk", "Microsoft Sentinel", "Nmap", "Wireshark", "Burp Suite", "Metasploit"],
};

const learning = ["LLM Security", "SOC Operations", "Microsoft Sentinel (Advanced)", "Kubernetes", "Docker"];

const timeline = [
  { year: "2026", title: "Cyber Security Intern", where: "Codtech IT Solutions", body: "Vulnerability assessment and ethical hacking with industry security tooling." },
  { year: "2025", title: "Content Creation Intern", where: "Shiksha.com", body: "Digital content production — scripting, shooting and post-processing." },
  { year: "2024", title: "Artificial Intelligence Intern", where: "Codec Technologies India", body: "ML workflows, NLP, Computer Vision and Generative AI experiments." },
  { year: "2022 – 2026", title: "B.E. Computer Engineering", where: "GGSCOE&RC, Nashik", body: "Full four-year engineering degree with a focus on software and systems." },
];

const projects = [
  { n: "01", name: "KumbhConnect", tag: "Smart Accommodation Platform", desc: "Full-stack smart accommodation listing platform with interactive UI, frontend, backend, cloud storage integration, and scalable user experience.", tools: "React · Node.js · Cloudinary", url: "https://kumbhconnect.netlify.app" },
  { n: "02", name: "Svadistha", tag: "Premium Premix Brand", desc: "Full-stack business platform for a premium tea and coffee premix brand with responsive UI, backend architecture, admin dashboard, and centralized order request management.", tools: "React · Node.js · Admin Dashboard", url: "https://svadistha.netlify.app" },
  { n: "03", name: "The Pet Heaven", tag: "Pet Boarding Platform", desc: "Responsive pet boarding platform with an intuitive interface and engaging user experience.", tools: "React · Responsive UI · Booking Flow", url: "https://thepetheaven.netlify.app" },
  { n: "04", name: "Sai Margdarshan", tag: "Service Business Site", desc: "Responsive business website with modern UI, service showcase, appointment booking, contact management, and customer engagement features.", tools: "React · Appointments · Contact", url: "https://saimargdarshan.netlify.app" },
  { n: "05", name: "100 Orders Club", tag: "Client Business Website", desc: "Developed and deployed a client business website with optimized UI/UX.", tools: "React · UI/UX · Live Deployment", url: "https://100ordersclub.netlify.app" },
  { n: "06", name: "Aryan Enterprises", tag: "Business Portfolio", desc: "Designed and developed a responsive business portfolio website.", tools: "React · Responsive · Business Site", url: "https://aryan-enterprises.netlify.app" },
];

const certifications = [
  { code: "CLLMSE", name: "Certified LLM Security Expert", issuer: "Red Team Leaders", tag: "LLM Security", year: "2025" },
  { code: "CTIGA", name: "Threat Intelligence & Governance Analyst", issuer: "Red Team Leaders", tag: "Threat Intel", year: "2025" },
  { code: "CRTOM", name: "Red Team Operations Management", issuer: "Red Team Leaders", tag: "Offensive Security", year: "2025" },
  { code: "CLLMSP", name: "LLM Security Professional", issuer: "Red Team Leaders", tag: "AI Security", year: "2025" },
  { code: "CSEDP", name: "Social Engineering Defense Practitioner", issuer: "Red Team Leaders", tag: "Human Layer", year: "2025" },
  { code: "CNSP", name: "Network Security Practitioner", issuer: "The SecOps Group", tag: "Network", year: "2025" },
  { code: "TATA", name: "Cybersecurity Analyst Job Simulation", issuer: "Tata · Forage", tag: "SOC", year: "2024" },
  { code: "JPMC", name: "Software Engineering Job Simulation", issuer: "J.P. Morgan · Forage", tag: "Engineering", year: "2024" },
];

const devicon = (slug: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}/${slug}-${variant}.svg`;

const techStack = [
  { name: "Python", icon: devicon("python") },
  { name: "JavaScript", icon: devicon("javascript") },
  { name: "TypeScript", icon: devicon("typescript") },
  { name: "Java", icon: devicon("java") },
  { name: "C", icon: devicon("c") },
  { name: "C++", icon: devicon("cplusplus") },
  { name: "HTML", icon: devicon("html5") },
  { name: "CSS", icon: devicon("css3") },
  { name: "React", icon: devicon("react") },
  { name: "Next.js", icon: devicon("nextjs") },
  { name: "Node.js", icon: devicon("nodejs") },
  { name: "Express", icon: devicon("express", "original") },
  { name: "Tailwind", icon: devicon("tailwindcss") },
  { name: "Bootstrap", icon: devicon("bootstrap") },
  { name: "MongoDB", icon: devicon("mongodb") },
  { name: "MySQL", icon: devicon("mysql") },
  { name: "PostgreSQL", icon: devicon("postgresql") },
  { name: "Firebase", icon: devicon("firebase", "plain") },
  { name: "NumPy", icon: devicon("numpy") },
  { name: "Pandas", icon: devicon("pandas") },
  { name: "TensorFlow", icon: devicon("tensorflow") },
  { name: "PyTorch", icon: devicon("pytorch") },
  { name: "OpenCV", icon: devicon("opencv") },
  { name: "Cloudinary", icon: "https://cdn.simpleicons.org/cloudinary/3448C5" },
  { name: "Docker", icon: devicon("docker") },
  { name: "Git", icon: devicon("git") },
  { name: "GitHub", icon: devicon("github") },
  { name: "Linux", icon: devicon("linux") },
  { name: "VS Code", icon: devicon("vscode") },
  { name: "Postman", icon: devicon("postman") },
  { name: "Figma", icon: devicon("figma") },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-clip">
      <IntroLoader />
      <CursorGlow />
      <Nav />
      <SideRail />
      <Hero />
      <Marquee />
      <About />
      <WhatIDo />
      <Timeline />
      <Work />
      <TechStack />
      <Certifications />
      <Contact />
      <Footer />
      <ThankYouCard />
    </div>
  );
}

function IntroLoader() {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const start = performance.now();
    const dur = 2600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  if (done) return null;
  return (
    <div
      className="fixed inset-0 z-[100] bg-background intro-out flex items-center justify-center overflow-hidden"
      onAnimationEnd={() => setDone(true)}
    >
      <div className="absolute inset-0 flex items-center whitespace-nowrap marquee-track font-display font-bold text-[16vw] leading-none uppercase opacity-90">
        <span className="mx-8">Computer Engineer</span>
        <span className="mx-8 text-violet">•</span>
        <span className="mx-8">Full-Stack Developer</span>
        <span className="mx-8 text-violet">•</span>
        <span className="mx-8">SOC Analyst</span>
        <span className="mx-8 text-violet">•</span>
        <span className="mx-8">Cybersecurity</span>
        <span className="mx-8 text-violet">•</span>
        <span className="mx-8">Computer Engineer</span>
        <span className="mx-8 text-violet">•</span>
        <span className="mx-8">Full-Stack Developer</span>
        <span className="mx-8 text-violet">•</span>
        <span className="mx-8">SOC Analyst</span>
        <span className="mx-8 text-violet">•</span>
        <span className="mx-8">Cybersecurity</span>
        <span className="mx-8 text-violet">•</span>
      </div>
      <div className="relative z-10 rounded-full bg-ink px-10 py-5 border border-violet/60 glow-violet flex items-center gap-6 min-w-[280px]">
        <span className="font-display text-sm tracking-[0.25em] text-white">LOADING</span>
        <span className="text-white/50 text-sm font-mono">{pct}%</span>
        <div className="ml-auto h-2 w-16 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-violet loader-fill" />
        </div>
      </div>
      <div className="absolute top-6 left-6 font-display font-bold tracking-tight text-sm">UD<span className="text-violet">.</span></div>
    </div>
  );
}

function CursorGlow() {
  const glowX = useMotionValue(-400);
  const glowY = useMotionValue(-400);
  const dotX = useMotionValue(-40);
  const dotY = useMotionValue(-40);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      glowX.set(e.clientX - 150);
      glowY.set(e.clientY - 150);
      dotX.set(e.clientX - 8);
      dotY.set(e.clientY - 8);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [glowX, glowY, dotX, dotY]);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none fixed top-0 left-0 z-[1] w-[300px] h-[300px] rounded-full opacity-60 blur-3xl"
      >
        <div
          className="w-full h-full rounded-full"
          style={{ background: "radial-gradient(circle, oklch(0.70 0.20 300 / 0.55), transparent 60%)" }}
        />
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x: dotX, y: dotY }}
        className="pointer-events-none fixed top-0 left-0 z-[60] w-4 h-4 rounded-full bg-violet shadow-[0_0_18px_rgba(167,139,250,0.9)] hidden md:block"
      />
    </>
  );
}

function SideRail() {
  const items = [
    { label: "GitHub", href: "https://github.com/udaydeore4", icon: "M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.6-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0C17.4 4.7 18.4 5 18.4 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.4 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" },
    { label: "LinkedIn", href: "https://linkedin.com/in/uday-deore-97656825b", icon: "M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10Zm-1.5-11.3a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5ZM19 19h-3v-5c0-1.2-.4-2-1.5-2s-1.7.8-1.7 2v5h-3V9h3v1.4A3.2 3.2 0 0 1 15.5 9c2.1 0 3.5 1.4 3.5 4.1V19Z" },
    { label: "Email", href: "mailto:Udaydeore7@gmail.com", icon: "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" },
  ];
  return (
    <aside className="hidden md:flex fixed left-4 lg:left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-5 text-white/60">
      {items.map((i) => (
        <a key={i.label} href={i.href} target="_blank" rel="noreferrer" aria-label={i.label} className="hover:text-violet transition">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d={i.icon} /></svg>
        </a>
      ))}
      <div className="mx-auto w-px h-16 bg-white/15" />
    </aside>
  );
}

function ResumeButton({ id = "batman" }: { id?: string }) {
  const [open, setOpen] = useState(false);


  const pathD =
    "M483.92 0S481.38 24.71 466 40.11c-11.74 11.74-24.09 12.66-40.26 15.07-9.42 1.41-29.7 3.77-34.81-.79-2.37-2.11-3-21-3.22-27.62-.21-6.92-1.36-16.52-2.82-18-.75 3.06-2.49 11.53-3.09 13.61S378.49 34.3 378 36a85.13 85.13 0 0 0-30.09 0c-.46-1.67-3.17-11.48-3.77-13.56s-2.34-10.55-3.09-13.61c-1.45 1.45-2.61 11.05-2.82 18-.21 6.67-.84 25.51-3.22 27.62-5.11 4.56-25.38 2.2-34.8.79-16.16-2.47-28.51-3.39-40.21-15.13C244.57 24.71 242 0 242 0H0s69.52 22.74 97.52 68.59c16.56 27.11 14.14 58.49 9.92 74.73C170 140 221.46 140 273 158.57c69.23 24.93 83.2 76.19 90 93.6 6.77-17.41 20.75-68.67 90-93.6 51.54-18.56 103-18.59 165.56-15.25-4.21-16.24-6.63-47.62 9.93-74.73C656.43 22.74 726 0 726 0z";

  return (
    <>
      <style>{`
        .batman-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 150px;
          height: 52px;
          padding: 0;
          border: none;
          background: transparent;
          cursor: pointer;
          filter: drop-shadow(0 0 10px color-mix(in oklab, var(--violet) 55%, transparent));
          transition: filter 0.3s ease, transform 0.3s ease;
        }
        .batman-btn:hover {
          filter: drop-shadow(0 0 22px color-mix(in oklab, var(--violet) 85%, transparent));
          transform: translateY(-2px);
        }
        .batman-btn svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }
        .batman-path {
          fill: url(#${id}Fill);
          stroke: rgba(212, 196, 252, 0.85);
          stroke-width: 5px;
          transition: all 0.3s ease;
        }
        .batman-btn:hover .batman-path {
          fill: url(#${id}FillHover);
          stroke: white;
          stroke-width: 6px;
        }
        .batman-text {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: white;
          text-shadow: 0 0 12px color-mix(in oklab, var(--violet) 80%, transparent);
          pointer-events: none;
          transition: all 0.3s ease;
        }
        .batman-btn:hover .batman-text {
          color: #f0eaff;
          text-shadow: 0 0 16px rgba(255,255,255,0.6);
        }
      `}</style>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="batman-btn"
        aria-label="View resume"
      >
        <svg viewBox="0 0 726 252.17" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id={`${id}Fill`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0.35)" />
              <stop offset="50%" stopColor="rgba(167, 139, 250, 0.22)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0.35)" />
            </linearGradient>
            <linearGradient id={`${id}FillHover`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(167, 139, 250, 0.55)" />
              <stop offset="50%" stopColor="rgba(139, 92, 246, 0.38)" />
              <stop offset="100%" stopColor="rgba(167, 139, 250, 0.55)" />
            </linearGradient>
            <filter id={`${id}Glow`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
              <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.6 0 0 0 0 0.4 0 0 0 0 1 0 0 0 1 0" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            className="batman-path"
            d={pathD}
            filter={`url(#${id}Glow)`}
          />
        </svg>
        <span className="batman-text">Resume</span>
      </button>

      {open && <ResumeModal open={open} setOpen={setOpen} />}
    </>
  );
}

function ResumeModal({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex flex-col bg-background"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full h-full flex flex-col bg-[#111]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 md:px-6 h-14 border-b border-white/10 bg-black/80 shrink-0">
          <button
            onClick={() => setOpen(false)}
            className="px-3 py-1.5 text-xs font-semibold rounded-md bg-violet/20 hover:bg-violet/40 text-white border border-violet/40 transition inline-flex items-center gap-1"
          >
            ← Back to Portfolio
          </button>
          <span className="text-sm font-semibold tracking-wider uppercase text-white/80 hidden sm:block">Uday Deore — Resume</span>
          <div className="flex items-center gap-2">
            <a
              href={"/Uday_Deore_Resume.pdf"}
              download="Uday_Deore_Resume.pdf"
              className="px-3 py-1.5 text-xs font-semibold rounded-md bg-violet text-white hover:opacity-90 transition"
            >
              Download
            </a>
            <button
              onClick={() => setOpen(false)}
              className="px-3 py-1.5 text-xs font-semibold rounded-md bg-white/10 hover:bg-white/20 text-white transition"
              aria-label="Close"
            >
              Close ✕
            </button>
          </div>
        </div>
        <iframe
          src={"/Uday_Deore_Resume.pdf#toolbar=1&zoom=100"}
          title="Uday Deore Resume"
          className="w-full flex-1 bg-white"
        />
      </div>
    </div>,
    document.body,
  );
}

function RibbonResumeButton() {
  const [open, setOpen] = useState(false);
  const maskSvg =
    `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='868' width='2500' viewBox='0 0 726 252.17'%3E%3Cpath d='M483.92 0S481.38 24.71 466 40.11c-11.74 11.74-24.09 12.66-40.26 15.07-9.42 1.41-29.7 3.77-34.81-.79-2.37-2.11-3-21-3.22-27.62-.21-6.92-1.36-16.52-2.82-18-.75 3.06-2.49 11.53-3.09 13.61S378.49 34.3 378 36a85.13 85.13 0 0 0-30.09 0c-.46-1.67-3.17-11.48-3.77-13.56s-2.34-10.55-3.09-13.61c-1.45 1.45-2.61 11.05-2.82 18-.21 6.67-.84 25.51-3.22 27.62-5.11 4.56-25.38 2.2-34.8.79-16.16-2.47-28.51-3.39-40.21-15.13C244.57 24.71 242 0 242 0H0s69.52 22.74 97.52 68.59c16.56 27.11 14.14 58.49 9.92 74.73C170 140 221.46 140 273 158.57c69.23 24.93 83.2 76.19 90 93.6 6.77-17.41 20.75-68.67 90-93.6 51.54-18.56 103-18.59 165.56-15.25-4.21-16.24-6.63-47.62 9.93-74.73C656.43 22.74 726 0 726 0z'/%3E%3C/svg%3E`;

  return (
    <>
      <style>{`
        .ribbon-btn {
          position: relative;
          width: 220px;
          height: 70px;
          padding: 0;
          border: none;
          background: transparent;
          cursor: pointer;
          -webkit-mask: url("${maskSvg}") no-repeat 50% 50%;
          mask: url("${maskSvg}") no-repeat 50% 50%;
          -webkit-mask-size: 100%;
          mask-size: 100%;
          transform: translateY(8px);
          filter: drop-shadow(0 0 14px color-mix(in oklab, var(--violet) 60%, transparent));
          transition: filter 0.3s ease;
        }
        .ribbon-btn:hover {
          filter: drop-shadow(0 0 28px color-mix(in oklab, var(--violet) 90%, transparent));
        }
        .ribbon-btn::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          box-shadow: 0px 0 0 0 white;
          transition: all 2s ease;
        }
        .ribbon-btn:hover::after {
          box-shadow: 0px -13px 56px 12px color-mix(in oklab, var(--violet) 60%, transparent);
        }
        .ribbon-btn span {
          position: absolute;
          width: 100%;
          font-size: 14px;
          font-weight: 700;
          left: 50%;
          top: 39%;
          letter-spacing: 3px;
          text-align: center;
          transform: translate(-50%, -50%);
          color: white;
          transition: all 2s ease;
          pointer-events: none;
          text-shadow: 0 0 12px rgba(0,0,0,0.5);
        }
        .ribbon-btn:hover span {
          color: var(--background);
          text-shadow: none;
        }
        .ribbon-btn::before {
          content: '';
          position: absolute;
          width: 0;
          height: 100%;
          background-color: var(--violet);
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          transition: all 1s ease;
        }
        .ribbon-btn:hover::before {
          width: 100%;
        }
      `}</style>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="ribbon-btn"
        aria-label="View resume"
      >
        <span>VIEW RESUME</span>
      </button>
      {open && <ResumeModal open={open} setOpen={setOpen} />}
    </>
  );
}





function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-background/40">
      <div className="mx-auto max-w-[110rem] px-6 md:px-14 h-20 grid grid-cols-[auto_1fr_auto] items-center gap-6">
        <a href="#top" className="font-display font-bold tracking-tight text-sm">UD</a>
        <a href="mailto:Udaydeore7@gmail.com" className="justify-self-center text-sm text-white/70 hover:text-violet transition hidden md:block">Udaydeore7@gmail.com</a>
        <nav className="justify-self-end flex items-center gap-6 md:gap-10 text-xs font-semibold tracking-[0.2em] uppercase">
          <div className="hidden md:flex items-center gap-10">
            <a href="#about" className="hover:text-violet transition">About</a>
            <a href="#work" className="hover:text-violet transition">Work</a>
            <a href="#contact" className="hover:text-violet transition">Contact</a>
          </div>
          <ResumeButton id="nav" />
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen pt-24 md:pt-32 pb-16 px-6 md:px-14 overflow-hidden">
      <div className="mx-auto max-w-[110rem] grid md:grid-cols-3 items-center gap-6 relative">
        {/* Left column: name */}
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display text-violet text-lg mb-4">Hello! I'm</p>
          <h1 className="font-display font-bold leading-[0.85] text-7xl md:text-8xl lg:text-9xl">
            UDAY<br/>DEORE
          </h1>
          <motion.div
            className="mt-20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <RibbonResumeButton />
          </motion.div>
        </motion.div>

        {/* Center: portrait with violet backlight */}
        <div className="relative flex items-center justify-center order-first md:order-none">
          <div className="absolute w-[80%] aspect-square rounded-full bg-violet/50 blur-3xl float-slow" />
          <div className="relative w-44 sm:w-56 md:w-64 aspect-[4/5] rounded-[2rem] overflow-hidden ring-1 ring-white/10 float-slow">
            <img src="/Uday_Deore_Profile.jpg" alt="Uday Deore" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
          </div>
        </div>

        {/* Right column: roles */}
        <div className="relative z-10 md:text-right">
          <p className="font-display text-violet text-lg mb-4">An</p>
          <div className="font-display font-bold leading-[0.9] text-4xl md:text-5xl lg:text-6xl uppercase">
            <div className="role-a">Computer Engineer</div>
            <div className="text-violet-soft mt-2">& Full-Stack Developer</div>
            <div className="text-white/50 mt-2 text-3xl md:text-4xl lg:text-5xl font-medium">with expertise in Cybersecurity</div>
          </div>
          <p className="mt-8 text-sm text-white/60 md:ml-auto max-w-xs">
            Building AI-driven, secure and scalable products from Nashik, India.
          </p>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = [
    "Software Engineer",
    "Full-Stack Developer",
    "SOC Analyst",
    "AI Generalist",
    "Cybersecurity",
    "Computer Engineer",
    "MERN Stack",
  ];
  const track = [...words, ...words];
  return (
    <div className="border-y border-white/10 py-6 overflow-hidden bg-ink relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent z-10" />
      <div className="inline-flex marquee-track-fast whitespace-nowrap will-change-transform">
        {track.map((r, i) => (
          <span key={i} className="mx-10 md:mx-16 font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase flex items-center gap-10 md:gap-16 text-white/90 shrink-0">
            {r}
            <span className="h-3 w-3 md:h-4 md:w-4 rounded-full bg-violet inline-block glow-violet shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="px-6 md:px-14 py-24 md:py-32">
      <div className="mx-auto max-w-[100rem] grid md:grid-cols-[1fr_2fr] gap-10 md:gap-16">
        <div>
          <p className="font-display text-sm tracking-widest uppercase text-violet">About Me</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold">A Computer Engineer<br/>with a builder's mindset.</h2>
        </div>
        <div className="space-y-6 text-lg text-white/70 leading-relaxed">
          <p className="text-white">
            I'm a results-oriented Computer Engineering graduate from Nashik, drawn to problems that sit
            at the intersection of <span className="text-violet font-semibold">software, AI and security</span>.
          </p>
          <p>
            I ship full-stack products end-to-end — from clean React front-ends and Node.js APIs to
            deployed, SEO-optimized client sites that have crossed <span className="text-violet font-semibold">24,000+ Google Search impressions</span>.
            I've interned across <span className="text-violet font-semibold">AI</span>, <span className="text-violet font-semibold">cybersecurity</span> and <span className="text-violet font-semibold">content teams</span>, and I hold multiple <span className="text-violet font-semibold">offensive-security</span>
            and <span className="text-violet font-semibold">LLM-security certifications</span> from <span className="text-violet font-semibold">Red Team Leaders</span> and <span className="text-violet font-semibold">The SecOps Group</span>.
          </p>
          <p>
            Outside of engineering, I'm a <span className="text-violet font-semibold">Perplexity Comet Campus Partner</span> and an active contributor on AI
            research platforms including <span className="text-violet font-semibold">respondent</span>, <span className="text-violet font-semibold">User Testing</span>, <span className="text-violet font-semibold">Userinterviews</span>, <span className="text-violet font-semibold">Outlier</span>, <span className="text-violet font-semibold">DataAnnotation</span>,
            <span className="text-violet font-semibold">Alignerr</span> and <span className="text-violet font-semibold">Mindrift AI</span>.
          </p>
          <p
            className="mt-10 pl-5 border-l-[3px] border-violet text-2xl md:text-3xl font-display font-bold italic leading-tight text-white"
            style={{ textShadow: "0 0 30px color-mix(in oklab, var(--violet) 35%, transparent)" }}
          >
            I don't just build websites. I build experiences people remember.
          </p>
        </div>
      </div>
    </section>
  );
}

function SkillCard({ title, description, tools }: { title: string; description: string; tools: string[] }) {
  return (
    <>
      <style>{`
        .skill-card {
          --sc-w: 100%;
          --sc-h: 420px;
          width: var(--sc-w);
          height: var(--sc-h);
          background: #050505;
          border-radius: 28px;
          border: 2px solid rgba(40, 40, 40, 0.9);
          padding: 7px;
          position: relative;
          box-shadow: 2px 8px 24px rgba(0, 0, 0, 0.55);
          transition: transform 0.3s ease;
        }
        .skill-card:hover {
          transform: translateY(-6px);
        }
        .skill-card-int {
          background-image: linear-gradient(
            to right bottom,
            #8e8989,
            rgba(255, 0, 68, 0.19),
            #5a3e4b,
            #262225,
            #2c0334,
            #ffffff,
            #6a6878,
            #c1d9ff,
            #003d94,
            #002e66,
            #001d3a,
            #020812
          );
          background-size: 200% 200%;
          background-position: 0% 0%;
          height: 100%;
          border-radius: 20px;
          transition: all 0.6s ease-out;
          overflow: hidden;
          position: relative;
        }
        .skill-card:hover .skill-card-int {
          background-position: 100% 100%;
        }
        .skill-card-top {
          position: absolute;
          top: 0px;
          right: 50%;
          transform: translate(50%, 0%);
          width: 32%;
          height: 16px;
          background-color: #050505;
          border-bottom-left-radius: 10px;
          border-bottom-right-radius: 10px;
          z-index: 10;
        }
        .skill-card-speaker {
          position: absolute;
          top: 2px;
          right: 50%;
          transform: translate(50%, 0%);
          width: 38%;
          height: 2px;
          border-radius: 2px;
          background-color: #141414;
        }
        .skill-card-camera {
          position: absolute;
          top: 5px;
          right: 84%;
          transform: translate(50%, 0%);
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.05);
        }
        .skill-card-int-dot {
          position: absolute;
          width: 2.5px;
          height: 2.5px;
          border-radius: 50%;
          top: 50%;
          right: 50%;
          transform: translate(50%, -50%);
          background-color: rgba(0, 0, 255, 0.2);
        }
        .skill-card-btn {
          position: absolute;
          width: 2px;
          border-radius: 2px;
        }
        .skill-card-btn1,
        .skill-card-btn2,
        .skill-card-btn3 {
          height: 40px;
          top: 30%;
          right: -3px;
          background-image: linear-gradient(to right, #111111, #222222, #333333, #464646, #595959);
        }
        .skill-card-btn2,
        .skill-card-btn3 {
          left: -3px;
          right: auto;
          transform: scale(-1);
        }
        .skill-card-btn2 {
          height: 28px;
          top: 26%;
        }
        .skill-card-btn3 {
          height: 28px;
          top: 36%;
        }
        .skill-card-btn4 {
          height: 42px;
          top: 43%;
          left: -3px;
          right: auto;
          background-image: linear-gradient(to right, #111111, #222222, #333333, #464646, #595959);
        }
        .skill-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(5,5,5,0.96) 0%, rgba(5,5,5,0.75) 40%, rgba(5,5,5,0.35) 100%);
          border-radius: 20px;
          pointer-events: none;
        }
        .skill-card-content {
          position: relative;
          z-index: 5;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          height: 100%;
          padding: 38px 22px 22px;
        }
        .skill-card-title {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 700;
          color: white;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }
        .skill-card-desc {
          margin-top: 8px;
          color: rgba(255, 255, 255, 0.72);
          font-size: 0.85rem;
          line-height: 1.5;
        }
        .skill-card-tools {
          margin-top: 16px;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .skill-card-tool {
          font-size: 0.7rem;
          padding: 5px 10px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.10);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(4px);
        }
        @media (max-width: 768px) {
          .skill-card {
            --sc-h: 360px;
          }
        }
      `}</style>
      <div className="skill-card">
        <div className="skill-card-btn skill-card-btn1" />
        <div className="skill-card-btn skill-card-btn2" />
        <div className="skill-card-btn skill-card-btn3" />
        <div className="skill-card-btn skill-card-btn4" />
        <div className="skill-card-int">
          <div className="skill-card-top">
            <div className="skill-card-camera">
              <div className="skill-card-int-dot" />
            </div>
            <div className="skill-card-speaker" />
          </div>
          <div className="skill-card-overlay" />
          <div className="skill-card-content">
            <h3 className="skill-card-title">{title}</h3>
            <p className="skill-card-desc">{description}</p>
            <div className="skill-card-tools">
              {tools.map((t) => (
                <span key={t} className="skill-card-tool">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function WhatIDo() {
  const descriptions: Record<string, string> = {
    Frontend: "Building responsive, interactive, and modern web interfaces.",
    Backend: "APIs, server logic, cloud storage, and media handling with Cloudinary.",
    "AI & Data": "End-to-end AI workflows, LLM apps, data analysis, and ML foundations.",
    Cybersecurity: "Security analysis, threat detection, and offensive tooling.",
  };
  return (
    <section className="px-6 md:px-14 py-24 md:py-32">
      <div className="mx-auto max-w-[100rem]">
        <h2 className="font-display text-6xl md:text-8xl font-bold uppercase">What <span className="text-violet-soft">I Do</span></h2>
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(skills).map(([title, tools]) => (
            <SkillCard key={title} title={title} description={descriptions[title]} tools={tools} />
          ))}
          <SkillCard title="Currently exploring" description="Next skills on my roadmap" tools={learning} />
          <div className="md:col-span-2 lg:col-span-3 rounded-2xl overflow-hidden min-h-[420px]">
            <PrintingPress />
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section id="experience" className="px-6 md:px-14 py-24 md:py-32">
      <div className="mx-auto max-w-[100rem]">
        <h2 className="font-display text-5xl md:text-7xl font-bold">My career &<br/><span className="text-violet-soft">experience</span></h2>
        <div className="mt-20 relative">
          {/* dashed vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px border-l border-dashed border-white/25 hidden md:block" />
          <div className="space-y-16">
            {timeline.map((t, i) => (
              <div key={t.title} className="grid md:grid-cols-2 gap-8 md:gap-16 items-center relative">
                {/* dot */}
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-violet glow-violet" />
                <div className={i % 2 === 0 ? "md:text-right md:pr-16" : "md:order-2 md:pl-16"}>
                  <div className="font-display text-2xl md:text-3xl font-semibold">{t.title}</div>
                  <div className="text-violet-soft text-sm mt-1">{t.where}</div>
                </div>
                <div className={i % 2 === 0 ? "md:pl-16" : "md:order-1 md:text-right md:pr-16"}>
                  <div className="font-display text-4xl md:text-5xl font-bold">{t.year}</div>
                  <p className="text-white/60 mt-3 max-w-md md:inline-block">{t.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  const swiperRef = useRef<SwiperType | null>(null);
  return (
    <section id="work" className="px-6 md:px-14 py-24 md:py-32 relative overflow-hidden">
      <style>{`
        .work-swiper { width: 100%; padding: 40px 0 60px !important; }
        .work-swiper .swiper-slide { width: 340px; height: 460px; transition: transform .4s ease; }
        @media (min-width: 768px) {
          .work-swiper .swiper-slide { width: 420px; height: 520px; }
        }
        .work-swiper .swiper-pagination-bullet { background: #fff !important; opacity: .3; }
        .work-swiper .swiper-pagination-bullet-active { background: hsl(var(--violet)) !important; opacity: 1; width: 24px; border-radius: 4px; transition: width .3s ease; }
      `}</style>
      <div className="mx-auto max-w-[100rem]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-6xl md:text-8xl font-bold uppercase">My <span className="text-violet-soft">Work</span></h2>
          <div className="flex items-center gap-3">
            <button
              aria-label="Previous project"
              onClick={() => swiperRef.current?.slidePrev()}
              className="h-12 w-12 rounded-full border border-white/20 bg-white/[0.03] hover:bg-violet/20 hover:border-violet flex items-center justify-center transition"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              aria-label="Next project"
              onClick={() => swiperRef.current?.slideNext()}
              className="h-12 w-12 rounded-full border border-white/20 bg-white/[0.03] hover:bg-violet/20 hover:border-violet flex items-center justify-center transition"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-12">
          <Swiper
            modules={[EffectCoverflow, Pagination, Autoplay]}
            effect="coverflow"
            grabCursor
            centeredSlides
            loop
            slidesPerView="auto"
            coverflowEffect={{ rotate: 30, stretch: 0, depth: 140, modifier: 1, slideShadows: false }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            onSwiper={(s) => { swiperRef.current = s; }}
            className="work-swiper"
          >
            {projects.map((p) => (
              <SwiperSlide key={p.name}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group block h-full w-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-8 backdrop-blur-sm hover:border-violet/60 transition relative overflow-hidden"
                >
                  <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet/30 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div>
                      <span className="font-display text-sm text-white/40">{p.n}</span>
                      <p className="mt-4 text-xs uppercase tracking-[0.25em] text-violet">{p.tag}</p>
                      <h3 className="mt-3 font-display text-3xl md:text-4xl font-bold leading-tight group-hover:text-violet-soft transition">{p.name}</h3>
                      <p className="mt-5 text-sm md:text-base text-white/70 leading-relaxed">{p.desc}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-widest">{p.tools}</p>
                      <div className="mt-4 inline-flex items-center gap-2 text-violet group-hover:translate-x-1 transition">
                        <span className="text-sm uppercase tracking-widest">Visit</span>
                        <span className="text-xl">→</span>
                      </div>
                    </div>
                  </div>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="px-6 md:px-14 py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[60vw] h-[60vw] max-w-3xl max-h-3xl rounded-full bg-violet/30 blur-[120px]" />
      </div>
      <div className="mx-auto max-w-[100rem] relative">
        <h2 className="font-display text-6xl md:text-8xl font-bold uppercase">Tech <span className="text-violet-soft">Stack</span></h2>
        <div className="mt-16 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4">
          {techStack.map((t) => (
            <div key={t.name} className="aspect-square rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center p-3 hover:border-violet/60 hover:bg-white/[0.08] hover:-translate-y-1 transition group">
              <img src={t.icon} alt={t.name} className="w-8 h-8 md:w-10 md:h-10 group-hover:scale-110 transition" loading="lazy" />
              <span className="mt-2 text-[10px] text-white/60 text-center leading-tight">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="px-6 md:px-14 py-24 md:py-32">
      <div className="mx-auto max-w-[100rem]">
        <p className="font-display text-sm tracking-widest uppercase text-violet">Certifications & Wins</p>
        <h2 className="mt-4 font-display text-5xl md:text-7xl font-bold">Certified. Shipped.<br/>Recognized.</h2>
        <div className="mt-16 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5">
            {certifications.map((c, i) => (
              <CertCard key={c.code} c={c} index={i} />
            ))}
          </div>
          <div className="space-y-6">
            <Highlight k="24K+" v="Google Search impressions on a deployed client site through organic SEO." />
            <Highlight k="4+" v="Client projects completed across full-stack web development, business sites and cloud-integrated platforms." />
            <Highlight k="$200+" v="Earned as a Perplexity Comet Campus Partner via community engagement." />
            <Highlight k="$300+" v={["Freelance AI evaluation and software testing", "Website usability analysis and UX feedback", "Data annotation, bug reporting and technical documentation", "Worked through Respondent, Mindrift AI, Outlier, DataAnnotation, Alignerr, UserTesting and Braintrust"]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function CertCard({ c, index }: { c: typeof certifications[number]; index: number }) {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-5 transition-all duration-500 hover:border-violet/60 hover:-translate-y-1"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-violet/30 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "14px 14px" }} />
      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 rounded-xl bg-violet/15 border border-violet/40 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-violet-soft" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 2l3 6 6 .9-4.5 4.2 1.1 6.4L12 16.8 6.4 19.5l1.1-6.4L3 8.9 9 8z" />
            </svg>
            <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-violet ring-2 ring-black" />
          </div>
          <div>
            <div className="font-display text-xl font-bold tracking-tight leading-none">{c.code}</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-white/40 mt-1">{c.year} · Certified</div>
          </div>
        </div>
        <span className="text-[10px] uppercase tracking-widest px-2 py-1 rounded-full border border-white/15 text-white/60 whitespace-nowrap">{c.tag}</span>
      </div>
      <div className="relative mt-5 font-display text-[15px] leading-snug text-white/90">{c.name}</div>
      <div className="relative mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
        <span className="text-xs text-white/50">{c.issuer}</span>
        <span className="text-[10px] uppercase tracking-widest text-violet-soft opacity-0 group-hover:opacity-100 transition-opacity">Verified ✓</span>
      </div>
    </div>
  );
}

function Highlight({ k, v }: { k: string; v: string | string[] }) {
  const items = Array.isArray(v) ? v : [v];
  return (
    <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
      <div className="font-display text-5xl font-bold text-violet-soft">{k}</div>
      <ul className="mt-3 space-y-1.5 text-white/70 text-sm list-disc list-inside">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 md:px-14 pt-24 md:pt-40 pb-0 relative overflow-hidden">
      <div className="absolute -bottom-40 right-0 w-[40rem] h-[40rem] rounded-full bg-violet/25 blur-[120px] pointer-events-none" />
      <div className="mx-auto max-w-[100rem] relative z-10">
        <h2 className="font-display text-6xl md:text-8xl font-bold uppercase">UDAY DEORE</h2>
        <div className="mt-16 grid md:grid-cols-3 gap-12">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/50">Email</div>
            <a href="mailto:Udaydeore7@gmail.com" className="mt-2 block font-display text-lg font-semibold hover:text-violet-soft transition">Udaydeore7@gmail.com</a>
            <div className="mt-8 text-xs uppercase tracking-widest text-white/50">Location</div>
            <div className="mt-2 font-display text-lg font-semibold">Nashik, Maharashtra</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-white/50">Social</div>
            <div className="mt-4">
              <ChaoticSocials />
            </div>
          </div>
          <div>
            <DesignedByCard />
            <div className="mt-6 text-xs text-white/40">© {new Date().getFullYear()}</div>
          </div>
        </div>
      </div>
      <div className="relative mt-16 md:mt-24 h-[220px] md:h-[260px] w-full pointer-events-none">
        <CrowdCanvas
          src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/175711/open-peeps-sheet.png"
          rows={15}
          cols={7}
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 md:px-14 py-10 border-t border-white/10">
      <div className="mx-auto max-w-[100rem] flex flex-wrap items-center justify-between gap-4 text-xs text-white/40 uppercase tracking-widest">
        <div>© {new Date().getFullYear()} Uday Deore</div>
        <div>Nashik → Everywhere</div>
      </div>
    </footer>
  );
}

function ThankYouCard() {
  return (
    <section className="px-6 md:px-14 py-20 flex items-center justify-center">
      <div className="relative bg-black w-[360px] sm:w-[460px] group transition-all duration-700 aspect-video flex items-center justify-center">
        <div className="transition-all flex flex-col items-center py-7 px-8 justify-start duration-300 group-hover:duration-1000 bg-white w-full h-full absolute group-hover:-translate-y-[45%] text-center shadow-2xl">
          <p className="text-2xl sm:text-3xl font-semibold text-gray-600 font-serif">Thank You</p>
          <p className="mt-3 text-[12px] sm:text-[13px] text-gray-700 leading-relaxed">
            Thanks for visiting my portfolio. I sincerely appreciate your time and consideration, and I look forward to contributing to your organization's success.
          </p>
          <p className="font-sans text-[11px] text-gray-800 pt-4 tracking-[0.25em] font-semibold">— UDAY DEORE</p>
        </div>
        <button className="bg-violet/90 text-white w-10 aspect-square rounded-full z-40 text-[10px] flex items-center justify-center font-semibold [clip-path:polygon(50%_0%,_80%_10%,_100%_35%,_100%_70%,_80%_90%,_50%_100%,_20%_90%,_0%_70%,_0%_35%,_20%_10%)] group-hover:opacity-0 transition-all duration-1000 group-hover:scale-0 group-hover:rotate-180 border-4 border-violet">
          UD
        </button>
        <div className="transition-all duration-1000 group-hover:duration-100 bg-neutral-800 absolute group-hover:[clip-path:polygon(50%_0%,_100%_0,_0_0)] w-full h-full [clip-path:polygon(50%_50%,_100%_0,_0_0)]" />
        <div className="transition-all duration-700 absolute w-full h-full bg-neutral-900 [clip-path:polygon(50%_50%,_0_0,_0_100%)]" />
        <div className="transition-all duration-700 absolute w-full h-full bg-neutral-800 [clip-path:polygon(50%_50%,_100%_0,_100%_100%)]" />
        <div className="transition-all duration-700 absolute w-full h-full bg-neutral-900 [clip-path:polygon(50%_50%,_100%_100%,_0_100%)]" />
      </div>
    </section>
  );
}

function ChaoticSocials() {
  const socials = [
    { label: "GitHub", href: "https://github.com/udaydeore4", path: "M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.6-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0C17.4 4.7 18.4 5 18.4 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.4 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" },
    { label: "LinkedIn", href: "https://linkedin.com/in/uday-deore-97656825b", path: "M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10Zm-1.5-11.3a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5ZM19 19h-3v-5c0-1.2-.4-2-1.5-2s-1.7.8-1.7 2v5h-3V9h3v1.4A3.2 3.2 0 0 1 15.5 9c2.1 0 3.5 1.4 3.5 4.1V19Z" },
    { label: "Email", href: "mailto:Udaydeore7@gmail.com", path: "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" },
    { label: "Instagram", href: "https://www.instagram.com/udaydeore_04?igsh=anA1aDN3cmo4b3Bl", path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5ZM17.75 6a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z" },
  ];
  return (
    <>
      <style>{`
        .chaos-terminal { width: 250px; height: 100px; position: relative; cursor: pointer; transform-style: preserve-3d; }
        .chaos-main { width: 100%; height: 100%; background: linear-gradient(90deg,#000 0%,#fff 2%,#000 4%,#fff 6%,#000 8%,#fff 10%,#000 100%), repeating-linear-gradient(0deg,#000 0,#000 1px,#fff 1px,#fff 2px); border: 4px solid #000; position: relative; overflow: visible; transition: all .3s cubic-bezier(.25,.46,.45,.94); box-shadow: 0 0 0 2px #fff, 0 0 0 4px #000, 0 0 0 6px #fff, 0 0 0 8px #000, 8px 8px 0 8px #00ffff, 16px 16px 0 8px rgba(0,0,0,.8); }
        .chaos-txt { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); font-weight: 900; font-size: 16px; color: #000; text-transform: uppercase; letter-spacing: 2px; z-index: 10; text-shadow: 1px 1px 0 #fff,-1px -1px 0 #fff,1px -1px 0 #fff,-1px 1px 0 #fff,2px 2px 0 #00ffff; animation: chaosGlitch 2s linear infinite; font-family: inherit; }
        @keyframes chaosGlitch { 0%,100%{transform:translate(-50%,-50%)}10%{transform:translate(-51%,-49%)}30%{transform:translate(-52%,-50%)}50%{transform:translate(-50%,-48%)}70%{transform:translate(-47%,-49%)}90%{transform:translate(-49%,-47%)} }
        .chaos-icons { position: absolute; top: -10px; left: -10px; width: calc(100% + 20px); height: calc(100% + 20px); display: grid; grid-template-columns: repeat(4,1fr); gap: 5px; padding: 15px; background: repeating-linear-gradient(0deg,#000 0,#000 3px,#fff 3px,#fff 6px), repeating-linear-gradient(90deg,#000 0,#000 3px,#fff 3px,#fff 6px); border: 4px solid #000; transform: scale(0) rotate(180deg); opacity: 0; transition: all .4s cubic-bezier(.68,-.55,.265,1.55); z-index: 15; box-shadow: 0 0 0 2px #00ffff, 0 0 0 4px #000, 0 0 0 6px #fff, 0 0 0 8px #000; }
        .chaos-unit { background: #fff; border: 2px solid #000; display: flex; align-items: center; justify-content: center; position: relative; transform: scale(0) rotate(360deg); transition: all .3s cubic-bezier(.68,-.55,.265,1.55); box-shadow: inset 0 0 0 1px #00ffff; }
        .chaos-unit svg { width: 20px; height: 20px; fill: #000; transition: all .2s ease; filter: drop-shadow(1px 1px 0 #00ffff); }
        .chaos-terminal:hover .chaos-main { transform: scale(.9) rotate(5deg); opacity: .3; }
        .chaos-terminal:hover .chaos-txt { transform: translate(-50%,-50%) scale(0) rotate(720deg); opacity: 0; }
        .chaos-terminal:hover .chaos-icons { transform: scale(1) rotate(0deg); opacity: 1; transition-delay: .2s; }
        .chaos-terminal:hover .chaos-unit { transform: scale(1) rotate(0deg); transition-delay: .1s; }
        .chaos-unit:hover { background: #00ffff !important; transform: scale(1.2) rotate(180deg) !important; }
        .chaos-unit:hover svg { transform: scale(1.2) rotate(-180deg); }
        .chaos-terminal::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(0deg,transparent 0,transparent 2px,rgba(0,255,255,.2) 2px,rgba(0,255,255,.4) 4px); pointer-events: none; z-index: 25; animation: chaosScan 1s linear infinite; }
        @keyframes chaosScan { 0%{transform:translateY(0)}100%{transform:translateY(10px)} }
      `}</style>
      <div className="chaos-terminal">
        <div className="chaos-main">
          <div className="chaos-txt">CONNECT</div>
        </div>
        <div className="chaos-icons">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="chaos-unit">
              <svg viewBox="0 0 24 24"><path d={s.path} /></svg>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
