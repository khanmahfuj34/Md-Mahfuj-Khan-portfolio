import React, { useRef, useState, useEffect } from "react";
import {
  Send,
  Download,
  ArrowDownCircle,
  Sparkles,
  Briefcase,
  CheckCircle,
  Linkedin,
  Github,
  Twitter,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { PERSONAL_INFO } from "../data";
import profileImg from "../../assets/photo.png";

interface HeroProps {
  activeSection?: string;
}

export const Hero: React.FC<HeroProps> = ({ activeSection = "hero" }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [stars, setStars] = useState<{ x: number; y: number; size: number; delay: number }[]>([]);

  // Typing effect
  const words = ["Full Stack Developer", "Software Engineer Intern", "Problem Solver", "React Enthusiast"];
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Generate stars once
  useEffect(() => {
    setStars(
      Array.from({ length: 50 }).map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        delay: Math.random() * 5,
      }))
    );
  }, []);

  // Mouse glow tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Typing loop
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const handleType = () => {
      const fullWord = words[wordIndex];
      if (!isDeleting) {
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(80);
        if (currentText === fullWord) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(40);
        if (currentText === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };
    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex, typingSpeed]);

  const { scrollY } = useScroll();
  const opacityHero = useTransform(scrollY, [0, 350], [1, 0]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 85;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - offset,
      behavior: "smooth",
    });
  };

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume/Mahfuj_Khan_CV_fweb.pdf";
    link.download = "Mahfuj_Khan_Resume.pdf";
    link.click();
  };


  return (
    <section
      id="hero"
      ref={containerRef}
      className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-32"
    >
      {/* ── Mouse-following glow ── */}
      <div
        className="pointer-events-none absolute rounded-full blur-[160px] transition-all duration-500"
        style={{
          width: 700,
          height: 700,
          left: mousePosition.x - 350,
          top: mousePosition.y - 350,
          background: "radial-gradient(circle, rgba(196,81,45,0.12) 0%, transparent 70%)",
        }}
      />

      {/* ── Background stars ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {stars.map((s, i) => (
          <div
            key={i}
            className="star-twinkle absolute rounded-full bg-[#C4512D]/15 dark:bg-amber-100/60"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      {/* ── Ambient orbs ── */}
      <div className="pointer-events-none absolute top-1/4 left-0 h-[500px] w-[500px] rounded-full bg-[#C4512D]/15 dark:bg-[#C4512D]/12 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-[#D99A32]/15 dark:bg-[#D99A32]/10 blur-[160px]" />

      {/* ── Left social bar — md+ only ── */}
      <div className="absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-3 z-30">
        {[
          { href: PERSONAL_INFO.linkedin, label: "LinkedIn", Icon: Linkedin, color: "#0a66c2" },
          { href: PERSONAL_INFO.github, label: "GitHub", Icon: Github, color: "#e2e8f0" },
          { href: PERSONAL_INFO.twitter, label: "Twitter", Icon: Twitter, color: "#1da1f2" },
        ].map(({ href, label, Icon, color }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} Profile`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE0D5] bg-white/70 dark:border-[#332219] dark:bg-[#211610]/80 backdrop-blur-sm text-[#6B5E53] dark:text-[#A99A8E] transition-all duration-300 hover:scale-110 hover:text-[#C4512D] dark:hover:text-[#D99A32] hover:border-[#F4D3C2] dark:hover:border-[#C4512D]/40 hover:bg-white dark:hover:bg-[#2A1D16]"
            style={{ "--hover-color": color } as React.CSSProperties}
          >
            <Icon size={16} />
          </a>
        ))}
      </div>



      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-20 lg:gap-x-12 xl:gap-x-20 items-center">

          {/* ════════════════════════════
              LEFT — Text content
          ════════════════════════════ */}
          <motion.div
            style={{ opacity: opacityHero }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6 md:gap-8 text-center lg:text-left"
          >
            {/* Status badge */}
            <div className="inline-flex mx-auto lg:mx-0 w-fit items-center gap-2 rounded-full border border-[#F4D3C2] dark:border-[#C4512D]/30 bg-[#FDF1EB]/90 dark:bg-[#C4512D]/10 px-4 py-1.5 backdrop-blur-sm">
              <Sparkles size={12} className="text-[#C4512D] dark:text-[#D99A32] animate-pulse" />
              <span className="text-xs font-semibold text-[#B3411F] dark:text-[#D99A32] tracking-wide">
                Software Engineer Intern @ SoftBD Ltd.
              </span>
            </div>

            {/* Heading group */}
            <div className="flex flex-col gap-3">
              <span className="font-display text-base sm:text-lg font-medium text-[#6B5E53] dark:text-[#A99A8E]">
                Hey, I'm 👋
              </span>

              <h1
                className="font-display font-extrabold tracking-tight text-[#1C130D] dark:text-[#F5EDE5] leading-[1.2]"
                style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}
              >
                {PERSONAL_INFO.name}
              </h1>

              {/* Typing subtitle */}
              <div className="flex items-center justify-center lg:justify-start gap-1 min-h-[2.25rem]">
                <span
                  className="font-display font-bold text-[#1C130D] dark:text-[#F5EDE5]"
                  style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)" }}
                >
                  I am a{" "}
                  <span className="text-[#C4512D] dark:text-[#D99A32] border-r-2 border-[#C4512D] dark:border-[#D99A32] pr-0.5 animate-pulse">
                    {currentText}
                  </span>
                </span>
              </div>
            </div>

            {/* Taglines */}
            <div className="flex flex-col gap-1.5 text-[#6B5E53] dark:text-[#A99A8E]">
              <p
                className="flex items-center justify-center lg:justify-start gap-2 font-medium"
                style={{ fontSize: "clamp(0.875rem, 1.5vw, 1rem)" }}
              >
                🚀 Turning ideas into Stunning Websites 💻
              </p>
              <p
                className="flex items-center justify-center lg:justify-start gap-2 opacity-75"
                style={{ fontSize: "clamp(0.8rem, 1.3vw, 0.9rem)" }}
              >
                <span className="text-[#C4512D] dark:text-[#D99A32]">|</span> Available for projects and collaborations ☀️
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={() => scrollToSection("contact")}
                className="group w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-[#C4512D] px-8 py-3.5 text-sm font-semibold text-white border border-transparent shadow-[0_4px_16px_rgba(196,81,45,0.25)] backdrop-blur-md transition-all duration-300 hover:bg-[#B04322] hover:shadow-[0_4px_20px_rgba(196,81,45,0.35)] dark:bg-[#C4512D] dark:border-transparent dark:text-white dark:shadow-[0_4px_20px_rgba(196,81,45,0.35)] dark:hover:bg-[#B04322] active:scale-[0.97] cursor-pointer"
              >
                Say Hello
                <Send size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>

              <button
                onClick={handleDownloadResume}
                className="group w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-[#EAE0D5] dark:border-[#3D2C22] bg-white/70 dark:bg-[#211610]/70 px-8 py-3.5 text-sm font-semibold text-[#1C130D] dark:text-[#F5EDE5] backdrop-blur-sm transition-all duration-300 hover:bg-white dark:hover:bg-[#2A1D16] hover:border-[#D6C8B8] dark:hover:border-[#C4512D]/40 active:scale-[0.97] shadow-[0_4px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] cursor-pointer"
              >
                <Download size={14} />
                Download Resume
              </button>
            </div>

            {/* Social links — mobile only (lg hides the absolute bar) */}
            <div className="flex items-center justify-center lg:hidden gap-3 pt-2">
              {[
                { href: PERSONAL_INFO.linkedin, label: "LinkedIn", Icon: Linkedin },
                { href: PERSONAL_INFO.github, label: "GitHub", Icon: Github },
                { href: PERSONAL_INFO.twitter, label: "Twitter", Icon: Twitter },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE0D5] dark:border-[#332219] bg-white/80 dark:bg-[#211610]/80 text-[#6B5E53] dark:text-[#A99A8E] transition-all hover:border-[#F4D3C2] dark:hover:border-[#C4512D]/40 hover:bg-[#FDF1EB] dark:hover:bg-[#2A1D16] hover:text-[#C4512D] dark:hover:text-[#D99A32]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* ════════════════════════════
              RIGHT — Profile image
          ════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
              {/* Halo glow */}
              <div className="absolute h-[380px] w-[380px] rounded-full blur-[100px] bg-[#C4512D]/20 dark:bg-[#C4512D]/18 pointer-events-none" />

            {/* Profile blob wrapper — max-w ensures it never overflows */}
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[450px]">

              {/* Gradient border blob */}
              <div className="profile-blob p-[3px] bg-gradient-to-br from-[#C4512D] via-[#D99A32] to-[#8C3418] shadow-[0_0_40px_rgba(196,81,45,0.20)] dark:shadow-[0_0_60px_rgba(196,81,45,0.35)]">
                {/* Inner frame */}
                <div className="profile-blob relative overflow-hidden bg-[#160F0C] w-full aspect-[5/6]">

                  {/* Grid mesh */}
                  <div className="absolute inset-0 bg-[radial-gradient(#D99A32_0.5px,transparent_0.5px)] [background-size:22px_22px] opacity-[0.07]" />

                  {/* Bottom gradient fade */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#211610]/80 to-transparent" />

                  {/* Scanner line - Photo এর পিছনে */}
                  <motion.div
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute left-0 right-0 h-[2px] bg-[#D99A32]/40 z-[2] pointer-events-none"
                  />

                  {/* Profile photo */}
                  <img
                    src={profileImg}
                    alt={PERSONAL_INFO.name}
                    className="absolute inset-0 w-full h-full object-cover object-top scale-105 origin-top transition-transform duration-700 hover:scale-110 z-10"
                  />
                </div>
              </div>

              {/* ─ Floating stat card 1: Problem Solving (top-right) ─ */}
              <div className="absolute -top-3 right-1 sm:-right-6 scale-90 sm:scale-100 glass-card rounded-2xl px-3 py-2.5 flex items-center gap-2.5 animate-float-slow z-20 whitespace-nowrap">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FDF1EB] dark:bg-[#C4512D]/15 text-[#C4512D] dark:text-[#D99A32] border border-[#F4D3C2]/60 dark:border-transparent">
                  <CheckCircle size={15} />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1C130D] dark:text-[#F5EDE5] leading-none">120+</div>
                  <div className="text-[9px] text-[#6B5E53] dark:text-[#A99A8E] font-semibold mt-0.5">Problem Solving</div>
                </div>
              </div>

              {/* ─ Floating stat card 2: Fresher (mid-left) ─ */}
              <div className="absolute top-[58%] -left-5 sm:-left-8 -translate-y-1/2 scale-90 sm:scale-100 glass-card rounded-2xl px-3 py-2.5 flex items-center gap-2.5 animate-float-medium z-20 whitespace-nowrap">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FEF6E9] dark:bg-[#D99A32]/15 text-[#D99A32] dark:text-[#D99A32] border border-[#F0D5A6]/60 dark:border-transparent">
                  <Sparkles size={15} className="animate-pulse" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1C130D] dark:text-[#F5EDE5] leading-none">SoftBD Ltd.</div>
                  <div className="text-[9px] text-[#6B5E53] dark:text-[#A99A8E] font-semibold mt-0.5">Software Engineer Intern</div>
                </div>
              </div>

              {/* ─ Floating stat card 3: Projects (bottom-right) ─ */}
              <div className="absolute -bottom-3 right-1 sm:-right-6 scale-90 sm:scale-100 glass-card rounded-2xl px-3 py-2.5 flex items-center gap-2.5 animate-float-fast z-20 whitespace-nowrap">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FDF1EB] dark:bg-[#C4512D]/15 text-[#C4512D] dark:text-[#D99A32] border border-[#F4D3C2]/60 dark:border-transparent">
                  <Briefcase size={15} />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1C130D] dark:text-[#F5EDE5] leading-none">20+</div>
                  <div className="text-[9px] text-[#6B5E53] dark:text-[#A99A8E] font-semibold mt-0.5">Finished Projects</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Section bridge (seamless gradient into About) ── */}
      <div className="section-bridge" />

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <button
          onClick={() => scrollToSection("about")}
          className="flex flex-col items-center gap-1 text-[#6B5E53] hover:text-[#C4512D] dark:text-[#A99A8E] dark:hover:text-[#D99A32] transition-colors duration-300"
        >
          <span className="text-[9px] font-mono tracking-[0.2em] uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
            <ArrowDownCircle size={17} />
          </motion.div>
        </button>
      </div>
    </section>
  );
};
