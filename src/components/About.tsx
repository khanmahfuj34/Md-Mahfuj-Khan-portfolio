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
      <div className="pointer-events-none absolute top-0 left-1/4 h-[400px] w-[600px] rounded-full bg-blue-300/20 dark:bg-purple-900/10 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[350px] w-[500px] rounded-full bg-indigo-300/20 dark:bg-indigo-900/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 md:px-16 lg:px-20 xl:px-24">

        {/* ── Section header ── */}
        <div className="mb-8 md:mb-10 flex flex-col gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-600 dark:text-purple-400">
              <span className="h-px w-8 bg-blue-600 dark:bg-purple-400" />
              <span className="font-mono text-sm font-semibold tracking-widest uppercase">
                01 / About Me
              </span>
            </div>
            <h2
              className="font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.2]"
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
            <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white/60 dark:border-white/5 dark:bg-white/[0.03] p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
                The Engineering Philosophy
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-gray-400">
                {PERSONAL_INFO.aboutDetailed}
              </p>
            </div>
          </motion.div>

          {/* RIGHT — Professional Status (equal height with Philosophy) */}
          <motion.div variants={cardVariants} className="lg:col-span-5 lg:h-full">
            {/* Professional Status card */}
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-blue-200 dark:border-purple-500/15 bg-gradient-to-br from-blue-50 to-indigo-50/50 dark:from-purple-500/10 dark:to-indigo-500/5 p-6 shadow-sm dark:shadow-none">
              <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-blue-500/15 dark:bg-purple-500/15 blur-2xl" />

              <div className="flex items-center gap-2 text-blue-600 dark:text-purple-400 mb-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 dark:bg-purple-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-500 dark:bg-purple-500" />
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Professional Status
                </span>
              </div>

              <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Software Engineer Intern — SoftBD Ltd.
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-gray-400">
                Currently contributing to real-world software development while gaining
                practical experience in professional development workflows, collaborative
                engineering, and production-oriented application development.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {["Full Stack Web Development", "Frontend & Backend Engineering", "Team Collaboration & Agile Development"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-gray-200 dark:border-white/8 bg-white/80 dark:bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-slate-600 dark:text-gray-300"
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
              <div className="flex items-start gap-3.5 rounded-xl border border-gray-200 bg-white/60 dark:border-white/5 dark:bg-white/[0.025] p-4 backdrop-blur-sm shadow-sm dark:shadow-none">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-purple-500/10 text-blue-600 dark:text-purple-400">
                  <MapPin size={17} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Based In</h4>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-gray-400">Dhaka, Bangladesh (UTC+6)</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-gray-200 bg-white/60 dark:border-white/5 dark:bg-white/[0.025] p-4 backdrop-blur-sm shadow-sm dark:shadow-none">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <GraduationCap size={17} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Education</h4>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-gray-400">B.Sc. CSE — Daffodil International University</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — journey */}
          <motion.div variants={cardVariants} className="lg:col-span-5">

            {/* Professional Journey card */}
            <div className="rounded-2xl border border-gray-200 bg-white/60 dark:border-white/5 dark:bg-white/[0.025] p-6 backdrop-blur-sm shadow-sm dark:shadow-none">
              <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
                <Milestone size={14} className="text-blue-500 dark:text-purple-400" />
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
                    className={`flex items-center justify-between gap-3 ${idx < arr.length - 1 ? "border-b border-gray-200 dark:border-white/5 pb-4" : ""
                      }`}
                  >
                    <div className="flex shrink-0 items-center gap-3">
                      <Icon size={13} className="text-slate-400 dark:text-gray-500" />
                      <span className="text-xs text-slate-650 dark:text-gray-400">{label}</span>
                    </div>
                    <span className="text-right font-mono text-xs font-bold text-slate-900 dark:text-white">{value}</span>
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
