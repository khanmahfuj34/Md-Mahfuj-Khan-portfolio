import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "./ThemeContext";
import {
  Menu,
  X,
  Sun,
  Moon,
  Home,
  User,
  Code2,
  GraduationCap,
  Briefcase,
  LayoutGrid,
  ChevronDown,
  Compass,
  Github,
  Mail
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { id: "hero", label: "Home", icon: Home },
    { id: "about", label: "About", icon: User },
    { id: "skills", label: "Tech Stack", icon: Code2 },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "education", label: "Qualification", icon: GraduationCap }
  ];

  const moreItems = [
    { id: "activities", label: "Activities", icon: Compass },
    { id: "github", label: "Codebase", icon: Github },
    { id: "contact", label: "Contact", icon: Mail }
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Auto-close mobile drawer when window resizes to desktop width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    setIsMoreOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 85; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const isMoreActive = moreItems.some(item => activeSection === item.id);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-4 pointer-events-none">
      {/* LOGO (Always clickable/visible) */}
      <div className="pointer-events-auto flex items-center">
        <div
          onClick={() => scrollToSection("hero")}
          className="flex cursor-pointer items-center space-x-1 font-display text-2xl font-bold tracking-wider text-[#1C130D] dark:text-[#F5EDE5]"
        >
          <span className="relative">
            <span className="absolute -left-2.5 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-[#C4512D] dark:bg-[#C4512D]" />
            M
          </span>
          <span className="text-[#C4512D] dark:text-[#D99A32]">K</span>
        </div>
      </div>

      {/* CENTERED DESKTOP NAV PILL */}
      <nav className="hidden md:flex items-center pointer-events-auto glass-navbar rounded-full px-2 py-1.5 gap-1 shadow-lg max-w-fit mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${isActive
                  ? "text-[#C4512D] bg-[#FDF1EB] border border-[#F4D3C2] shadow-[0_4px_12px_rgba(196,81,45,0.08)] dark:bg-[#2A1D16] dark:border-[#4D3426] dark:text-[#F5EDE5] dark:shadow-[0_0_12px_rgba(196,81,45,0.25)]"
                  : "text-[#6B5E53] hover:text-[#1C130D] dark:text-[#A99A8E] dark:hover:text-[#F5EDE5]"
                }`}
            >
              <Icon
                size={14}
                className={`transition-colors ${isActive
                    ? "text-[#D99A32] dark:text-[#D99A32]"
                    : "text-[#6B5E53] dark:text-[#A99A8E] group-hover:text-[#1C130D]"
                  }`}
              />
              <span>{item.label}</span>
              {isActive && (
                <motion.span
                  layoutId="activeNavBackground"
                  className="absolute inset-0 rounded-full bg-[#C4512D]/10 dark:bg-[#D99A32]/10 -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}

        {/* MORE DROPDOWN TAB */}
        <div ref={moreRef} className="relative">
          <button
            onClick={() => setIsMoreOpen(!isMoreOpen)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${isMoreActive
                ? "text-[#C4512D] bg-[#FDF1EB] border border-[#F4D3C2] shadow-[0_4px_12px_rgba(196,81,45,0.08)] dark:bg-[#2A1D16] dark:border-[#4D3426] dark:text-[#F5EDE5] dark:shadow-[0_0_12px_rgba(196,81,45,0.25)]"
                : "text-[#6B5E53] hover:text-[#1C130D] dark:text-[#A99A8E] dark:hover:text-[#F5EDE5]"
              }`}
          >
            <LayoutGrid
              size={14}
              className={`transition-colors ${isMoreActive
                  ? "text-[#D99A32] dark:text-[#D99A32]"
                  : "text-[#6B5E53] dark:text-[#A99A8E]"
                }`}
            />
            <span>More</span>
            <ChevronDown size={12} className={`transition-transform duration-200 ${isMoreOpen ? "rotate-180" : ""}`} />
          </button>

          {/* MORE DROPDOWN MENU */}
          <AnimatePresence>
            {isMoreOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full right-0 mt-2 w-48 rounded-2xl border border-[#EAE0D5] bg-white/95 p-1.5 shadow-xl backdrop-blur-md dark:border-[#3D2C22] dark:bg-[#211610]/95"
              >
                {moreItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${isActive
                          ? "bg-[#FDF1EB] text-[#C4512D] dark:bg-[#2A1D16] dark:text-[#D99A32]"
                          : "text-[#6B5E53] hover:bg-[#FAF6F0] dark:text-[#A99A8E] dark:hover:bg-[#2A1D16]/60"
                        }`}
                    >
                      <Icon size={14} className={isActive ? "text-[#C4512D] dark:text-[#D99A32]" : "text-[#A99A8E]"} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* CONTROLS (Theme Toggle, Mobile Menu) */}
      <div className="pointer-events-auto flex items-center space-x-2">
        {/* THEME TOGGLE (Sun/Moon in glowing circle) */}
        <button
          onClick={toggleTheme}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAE0D5] bg-[#FDF1EB]/90 text-[#C4512D] shadow-md transition-all duration-300 hover:scale-105 active:scale-95 hover:border-[#F4D3C2] hover:bg-[#FCE8DE] dark:border-[#3D2C22] dark:bg-[#211610]/90 dark:text-[#D99A32] dark:shadow-[0_0_15px_rgba(217,154,50,0.15)] dark:hover:shadow-[0_0_20px_rgba(196,81,45,0.3)] dark:hover:border-[#C4512D]/50"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={18} className="animate-spin-slow" /> : <Moon size={18} />}
        </button>

        {/* MOBILE MENU TOGGLE */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAE0D5] bg-white text-[#6B5E53] transition-all hover:bg-[#FDF1EB] dark:border-[#3D2C22] dark:bg-[#211610]/90 dark:text-[#A99A8E] dark:hover:bg-[#2A1D16] md:hidden"
          aria-label="Toggle mobile menu"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* MOBILE NAV PANEL WITH BACKDROP */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Full screen backdrop blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 -z-10 bg-black/45 backdrop-blur-xs md:hidden pointer-events-auto w-screen h-screen top-0 left-0"
            />
            {/* Mobile menu floating container */}
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="pointer-events-auto fixed top-20 left-4 right-4 rounded-3xl border border-[#EAE0D5] bg-white/95 p-4 shadow-2xl backdrop-blur-lg dark:border-[#3D2C22] dark:bg-[#211610]/95 md:hidden max-h-[calc(100vh-100px)] overflow-y-auto z-50"
            >
              <div className="space-y-1">
                {[...navItems, ...moreItems].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors ${isActive
                          ? "text-[#C4512D] bg-[#FDF1EB] border border-[#F4D3C2] dark:bg-[#2A1D16] dark:border-[#4D3426] dark:text-[#F5EDE5]"
                          : "text-[#6B5E53] hover:bg-[#FAF6F0] dark:text-[#A99A8E] dark:hover:bg-[#2A1D16]/60"
                        }`}
                    >
                      <Icon size={16} className={isActive ? "text-[#D99A32] dark:text-[#D99A32]" : "text-[#A99A8E]"} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
