import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SKILL_CATEGORIES } from "../data";
import {
  Flame, Compass, Code2, Braces, Palette, MoveUpRight,
  Cpu, Network, Radio, KeyRound, CreditCard,
  Database, Columns3, Grid, CloudLightning, Server,
  GitBranch, Github, Triangle, Terminal, Laptop, ShieldCheck, Rocket
} from "lucide-react";
import { SiGit, SiGithub, SiVercel, SiNetlify, SiRailway } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import profastImg from "../../assets/image.png";

// Lucide and react-icons mapping component
const SkillIcon: React.FC<{ iconName: string; className?: string }> = ({ iconName, className }) => {
  const iconProps = { className: className || "h-5 w-5", size: 20 };
  switch (iconName) {
    case "Flame": return <Flame {...iconProps} className={`${className} text-[#C4512D]`} />;
    case "Compass": return <Compass {...iconProps} className={`${className} text-[#1C130D] dark:text-[#F5EDE5]`} />;
    case "Code2": return <Code2 {...iconProps} className={`${className} text-[#C4512D]`} />;
    case "Braces": return <Braces {...iconProps} className={`${className} text-[#D99A32]`} />;
    case "Palette": return <Palette {...iconProps} className={`${className} text-amber-500`} />;
    case "MoveUpRight": return <MoveUpRight {...iconProps} className={`${className} text-[#C4512D]`} />;
    case "Cpu": return <Cpu {...iconProps} className={`${className} text-emerald-500`} />;
    case "Network": return <Network {...iconProps} className={`${className} text-[#D99A32]`} />;
    case "Radio": return <Radio {...iconProps} className={`${className} text-[#C4512D]`} />;
    case "KeyRound": return <KeyRound {...iconProps} className={`${className} text-[#D99A32]`} />;
    case "CreditCard": return <CreditCard {...iconProps} className={`${className} text-[#C4512D]`} />;
    case "Database": return <Database {...iconProps} className={`${className} text-emerald-500`} />;
    case "Columns3": return <Columns3 {...iconProps} className={`${className} text-[#D99A32]`} />;
    case "Grid": return <Grid {...iconProps} className={`${className} text-amber-500`} />;
    case "CloudLightning": return <CloudLightning {...iconProps} className={`${className} text-orange-400`} />;
    case "Server": return <Server {...iconProps} className={`${className} text-emerald-400`} />;
    case "GitBranch": return <GitBranch {...iconProps} className={`${className} text-[#C4512D]`} />;
    case "Github": return <Github {...iconProps} className={`${className} text-[#1C130D] dark:text-[#F5EDE5]`} />;
    case "Triangle": return <Triangle {...iconProps} className={`${className} text-[#1C130D] dark:text-[#F5EDE5]`} />;
    case "Terminal": return <Terminal {...iconProps} className={`${className} text-orange-500`} />;
    case "Laptop": return <Laptop {...iconProps} className={`${className} text-[#D99A32]`} />;
    case "Rocket": return <Rocket {...iconProps} className={`${className} text-[#C4512D]`} />;

    // Exact Platform Icons (react-icons)
    // Using 'any' cast because IconBaseProps typing in this version doesn't export 'className' correctly
    case "SiGit": return <SiGit {...(iconProps as any)} className={`${className} text-[#F05032]`} />;
    case "SiGithub": return <SiGithub {...(iconProps as any)} className={`${className} text-black dark:text-white`} />;
    case "SiVercel": return <SiVercel {...(iconProps as any)} className={`${className} text-black dark:text-white`} />;
    case "VscVscode": return <VscVscode {...(iconProps as any)} className={`${className} text-[#007ACC]`} />;
    case "SiNetlify": return <SiNetlify {...(iconProps as any)} className={`${className} text-[#00C7B7]`} />;
    case "SiRailway": return <SiRailway {...(iconProps as any)} className={`${className} text-black dark:text-white`} />;
    
    case "ProfastImage": return <img src={profastImg} alt="Profast" className={`${className || "h-5 w-5"} object-contain`} />;

    default: return <ShieldCheck {...iconProps} className={className} />;
  }
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Tech" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "database", label: "Database" },
    { id: "tools", label: "Tools & Platforms" },
  ];

  const getFilteredSkills = () => {
    if (activeCategory === "all") {
      return SKILL_CATEGORIES.flatMap(cat => cat.skills.map(skill => ({ ...skill, categoryId: cat.id })));
    }
    const cat = SKILL_CATEGORIES.find(c => c.id === activeCategory);
    return cat ? cat.skills.map(skill => ({ ...skill, categoryId: cat.id })) : [];
  };

  const getCategoryColor = (catId: string) => {
    switch (catId) {
      case "frontend": return "bg-[#C4512D]/10 text-[#C4512D] border-[#C4512D]/30 dark:text-[#D99A32] dark:bg-[#C4512D]/15 dark:border-[#C4512D]/30";
      case "backend": return "bg-[#D99A32]/10 text-[#B87B19] border-[#D99A32]/30 dark:text-[#D99A32] dark:bg-[#D99A32]/15 dark:border-[#D99A32]/30";
      case "database": return "bg-[#C4512D]/10 text-[#C4512D] border-[#C4512D]/20 dark:text-[#F5EDE5] dark:bg-[#211610] dark:border-[#3D2C22]";
      case "tools": return "bg-[#D99A32]/10 text-[#A66C15] border-[#D99A32]/25 dark:text-[#D99A32] dark:bg-[#D99A32]/10 dark:border-[#D99A32]/25";
      default: return "bg-[#FAF6F0] dark:bg-[#211610] text-[#6B5E53] dark:text-[#A99A8E]";
    }
  };

  return (
    <section
      id="skills"
      className="relative bg-[#FAF6F0]/60 pt-6 md:pt-8 pb-20 transition-colors duration-300 dark:bg-[#160F0C]"
    >
      <div className="absolute left-0 bottom-0 h-64 w-64 rounded-full bg-[#C4512D]/5 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <div className="space-y-4 text-center md:mx-auto md:max-w-2xl">
          <div className="flex items-center justify-center space-x-2 text-[#C4512D] dark:text-[#D99A32]">
            <span className="h-1 w-6 rounded-full bg-[#C4512D] dark:bg-[#D99A32]" />
            <span className="font-mono text-xs font-semibold tracking-wider uppercase">02 / Technical Spectrum</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1C130D] sm:text-4xl dark:text-[#F5EDE5]">
            Modern, Industry-Standard Stack
          </h2>
          <p className="text-base text-[#6B5E53] dark:text-[#A99A8E]">
            A comprehensive matrix of technical skill structures mapped to modern enterprise standards. No arbitrary scores, just production-level proficiency.
          </p>
        </div>

        {/* FILTER CONTROL NAV */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base font-semi-bold transition-all duration-300 cursor-pointer ${activeCategory === cat.id
                ? "bg-[#C4512D] text-white shadow-lg shadow-[#C4512D]/30 dark:bg-[#C4512D] scale-105 ring-2 ring-[#D99A32]/40 ring-offset-2 dark:ring-offset-[#160F0C]"
                : "border border-[#EAE0D5] bg-white text-[#6B5E53] hover:bg-[#FAF6F0] hover:text-[#1C130D] hover:shadow-md hover:scale-[1.02] dark:border-[#332219] dark:bg-[#211610] dark:text-[#A99A8E] dark:hover:bg-[#2A1D16] dark:hover:text-[#F5EDE5]"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* GRID OF INTERESTING CARDS */}
        <motion.div
          layout
          className="mt-10 grid gap-3 min-[375px]:grid-cols-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {getFilteredSkills().map((skill) => (
              <motion.div
                layout
                key={`${skill.categoryId}-${skill.name}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -3, transition: { duration: 0.12 } }}
                className="group relative overflow-hidden rounded-2xl border border-[#EAE0D5] bg-white p-4 sm:p-5 shadow-xs backdrop-blur-md transition-all hover:border-[#C4512D]/40 hover:shadow-lg dark:border-[#332219] dark:bg-[#211610] dark:hover:border-[#C4512D]/40"
              >
                {/* Micro hovering border glow */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-[#C4512D]/0 via-transparent to-[#D99A32]/0 group-hover:from-[#C4512D]/5 group-hover:to-[#D99A32]/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <div className="flex items-center space-x-3.5 min-w-0">
                    {/* Floating Icon Box */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EAE0D5] bg-[#FAF6F0] dark:border-[#332219] dark:bg-[#160F0C] transition-transform duration-200 group-hover:scale-105">
                      <SkillIcon iconName={skill.icon} />
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-[#1C130D] dark:text-[#F5EDE5] group-hover:text-[#C4512D] dark:group-hover:text-[#D99A32] transition-colors truncate">
                        {skill.name}
                      </h4>
                      <p className="mt-0.5 text-[10px] font-mono text-[#6B5E53] dark:text-[#A99A8E] uppercase tracking-widest truncate">
                        {SKILL_CATEGORIES.find(c => c.id === skill.categoryId)?.title.split(" ")[0]}
                      </p>
                    </div>
                  </div>

                  {/* Proficiency Tag Label (Classmorphic pill) */}
                  <span className={`inline-flex shrink-0 w-fit rounded-full border px-2.5 py-0.8 text-[10px] font-bold ${getCategoryColor(skill.categoryId)}`}>
                    {skill.label}
                  </span>
                </div>

                {/* Subtext describing core capability inside card */}

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Soft Skills Quick Accent Footer */}
        <div className="mt-12 rounded-2xl border border-dashed border-[#EAE0D5] bg-white/50 p-6 text-center dark:border-[#332219] dark:bg-[#211610]/40">
          <h4 className="text-sm font-semibold text-[#1C130D] dark:text-[#F5EDE5] uppercase tracking-wider mb-3">
            Core Behavioral Strengths
          </h4>
          <div className="flex flex-wrap justify-center gap-2.5">
            {["Active Listening", "Adaptive Professional Communication", "Team & Task Leadership", "Algorithmic Problem-Solving", "Strategic Time Management"].map((item) => (
              <span
                key={item}
                className="rounded-full bg-[#FAF6F0] border border-[#EAE0D5] px-3 py-1 text-xs font-medium text-[#6B5E53] dark:bg-[#160F0C] dark:border-[#332219] dark:text-[#A99A8E]"
              >
                ● {item}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
