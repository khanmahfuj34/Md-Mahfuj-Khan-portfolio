import React from "react";
import {
  GraduationCap,
  MapPin,
  Search,
  Milestone,
  Briefcase,
  Target,
  Layers,
} from "lucide-react";
import { motion } from "motion/react";
import { PERSONAL_INFO } from "../data";

export const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
  };

  return (
    <section
      id="about"
      className="about-section relative pt-16 md:pt-20 pb-6 md:pb-8 transition-colors duration-300"
    >
      {/* Ambient radial glows to blend with Hero bridge */}
      <div className="pointer-events-none absolute top-0 left-1/4 h-[400px] w-[600px] rounded-full bg-[#C4512D]/12 dark:bg-[#C4512D]/8 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[350px] w-[500px] rounded-full bg-[#D99A32]/12 dark:bg-[#D99A32]/8 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 md:px-16 lg:px-20 xl:px-24">

        {/* ── Section header ── */}
        <div className="mb-8 md:mb-10 flex flex-col gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#C4512D] dark:text-[#D99A32]">
              <span className="h-px w-8 bg-[#C4512D] dark:bg-[#D99A32]" />
              <span className="font-mono text-sm font-semibold tracking-widest uppercase">
                01 / About Me
              </span>
            </div>
            <h2
              className="font-display font-extrabold tracking-tight text-[#1C130D] dark:text-[#F5EDE5] leading-[1.2]"
              style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
            >
              Sensing Code, Designing Experiences
            </h2>
          </div>
        </div>

        {/* ── Content grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 lg:grid-cols-12 lg:items-stretch"
        >
          {/* TOP ROW — equal-height cards */}
          {/* LEFT — Philosophy */}
          <motion.div variants={cardVariants} className="lg:col-span-7 lg:h-full">
            {/* Philosophy card */}
            <div className="flex h-full flex-col rounded-2xl border border-[#EAE0D5] bg-white/70 dark:border-[#332219] dark:bg-[#211610]/80 p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
              <h3 className="font-display text-lg font-bold text-[#1C130D] dark:text-[#F5EDE5] mb-4">
                The Engineering Philosophy
              </h3>
              <p className="text-sm leading-relaxed text-[#6B5E53] dark:text-[#A99A8E]">
                {PERSONAL_INFO.aboutDetailed}
              </p>
            </div>
          </motion.div>

          {/* RIGHT — Professional Status (equal height with Philosophy) */}
          <motion.div variants={cardVariants} className="lg:col-span-5 lg:h-full">
            {/* Professional Status card */}
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#F4D3C2] dark:border-[#C4512D]/25 bg-gradient-to-br from-[#FDF1EB] to-[#FEF6E9]/60 dark:from-[#C4512D]/12 dark:to-[#D99A32]/6 p-6 shadow-sm dark:shadow-none">
              <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#C4512D]/15 dark:bg-[#C4512D]/15 blur-2xl" />

              <div className="flex items-center gap-2 text-[#C4512D] dark:text-[#D99A32] mb-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C4512D] dark:bg-[#D99A32] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C4512D] dark:bg-[#D99A32]" />
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Professional Status
                </span>
              </div>

              <h4 className="font-display text-lg font-bold text-[#1C130D] dark:text-[#F5EDE5]">
                Software Engineer Intern — SoftBD Ltd.
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#6B5E53] dark:text-[#A99A8E]">
                Currently contributing to real-world software development while gaining
                practical experience in professional development workflows, collaborative
                engineering, and production-oriented application development.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {["Full Stack Web Development", "Frontend & Backend Engineering", "Team Collaboration & Agile Development"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#EAE0D5] dark:border-[#3D2C22] bg-white/90 dark:bg-[#211610] px-2.5 py-1 text-[10px] font-semibold text-[#6B5E53] dark:text-[#A99A8E]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* BOTTOM ROW */}
          {/* LEFT — Detail mini-cards */}
          <motion.div variants={cardVariants} className="lg:col-span-7">
            {/* Detail mini-cards */}
            <div className="grid h-full gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3.5 rounded-xl border border-[#EAE0D5] bg-white/70 dark:border-[#332219] dark:bg-[#211610]/80 p-4 backdrop-blur-sm shadow-sm dark:shadow-none">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FDF1EB] dark:bg-[#C4512D]/15 text-[#C4512D] dark:text-[#D99A32]">
                  <MapPin size={17} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#1C130D] dark:text-[#F5EDE5]">Based In</h4>
                  <p className="mt-0.5 text-xs text-[#6B5E53] dark:text-[#A99A8E]">Dhaka, Bangladesh (UTC+6)</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-[#EAE0D5] bg-white/70 dark:border-[#332219] dark:bg-[#211610]/80 p-4 backdrop-blur-sm shadow-sm dark:shadow-none">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FEF6E9] dark:bg-[#D99A32]/15 text-[#D99A32] dark:text-[#D99A32]">
                  <GraduationCap size={17} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#1C130D] dark:text-[#F5EDE5]">Education</h4>
                  <p className="mt-0.5 text-xs text-[#6B5E53] dark:text-[#A99A8E]">B.Sc. CSE — Daffodil International University</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — journey */}
          <motion.div variants={cardVariants} className="lg:col-span-5">

            {/* Professional Journey card */}
            <div className="rounded-2xl border border-[#EAE0D5] bg-white/70 dark:border-[#332219] dark:bg-[#211610]/80 p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
              <h4 className="font-display text-sm font-semibold text-[#1C130D] dark:text-[#F5EDE5] mb-5 flex items-center gap-2">
                <Milestone size={14} className="text-[#C4512D] dark:text-[#D99A32]" />
                Professional Journey
              </h4>

              <div className="space-y-4">
                {[
                  { icon: Briefcase, label: "Current Role", value: "Software Engineer Intern — SoftBD Ltd." },
                  { icon: GraduationCap, label: "Education", value: "B.Sc. CSE — DIU" },
                  { icon: Layers, label: "Primary Focus", value: "Full Stack Web Development" },
                  { icon: Search, label: "Project Experience", value: "Modern Full-Stack Applications" },
                  { icon: Target, label: "Current Goal", value: "Building Production-Ready Software" },
                ].map(({ icon: Icon, label, value }, idx, arr) => (
                  <div
                    key={label}
                    className={`flex items-center justify-between gap-3 ${idx < arr.length - 1 ? "border-b border-[#EAE0D5] dark:border-[#332219] pb-4" : ""
                      }`}
                  >
                    <div className="flex shrink-0 items-center gap-3">
                      <Icon size={13} className="text-[#A99A8E] dark:text-[#A99A8E]" />
                      <span className="text-xs text-[#6B5E53] dark:text-[#A99A8E]">{label}</span>
                    </div>
                    <span className="text-right font-mono text-xs font-bold text-[#1C130D] dark:text-[#F5EDE5]">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
