import React from "react";
import { GraduationCap, Award, MapPin, Calendar, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import { EDUCATION } from "../data";

export const Education: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="education"
      className="relative bg-[#FAF6F0]/60 py-20 transition-colors duration-300 dark:bg-[#160F0C]"
    >
      <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-[#C4512D]/5 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="space-y-4 text-center md:mx-auto md:max-w-2xl mb-16">
          <div className="flex items-center justify-center space-x-2 text-[#C4512D] dark:text-[#D99A32]">
            <span className="h-1 w-6 rounded-full bg-[#C4512D] dark:bg-[#D99A32]" />
            <span className="font-mono text-xs font-semibold tracking-wider uppercase">04 / Academic Foundation</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1C130D] sm:text-4xl dark:text-[#F5EDE5]">
            Educational Trajectory
          </h2>
          <p className="text-base text-[#6B5E53] dark:text-[#A99A8E]">
            A history of rigorous learning with continuous technical devotion.
          </p>
        </div>

        {/* TIMELINE TRACK */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l-2 border-[#EAE0D5] pl-6 dark:border-[#332219] sm:pl-10"
        >
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={edu.id}
              variants={itemVariants}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline Connector Circle Point */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white ring-4 ring-[#FDF1EB] dark:bg-[#160F0C] dark:ring-[#C4512D]/25">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C4512D] dark:bg-[#D99A32]" />
              </span>

              {/* Card Surface */}
              <div className="group relative rounded-2xl border border-[#EAE0D5] bg-white p-6 shadow-xs backdrop-blur-md transition-all hover:border-[#C4512D]/40 hover:shadow-md dark:border-[#332219] dark:bg-[#211610]">
                {/* Visual hovering border accent */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1 rounded-l-2xl bg-[#C4512D] opacity-0 group-hover:opacity-100 transition-opacity dark:bg-[#D99A32]" />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  
                  {/* Left Side: Major Details */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-1.5">
                      <GraduationCap size={16} className="text-[#C4512D] dark:text-[#D99A32]" />
                      <h3 className="font-display text-lg font-bold text-[#1C130D] dark:text-[#F5EDE5] group-hover:text-[#C4512D] dark:group-hover:text-[#D99A32] transition-colors">
                        {edu.degree}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-[#6B5E53] dark:text-[#A99A8E]">
                      <span className="font-semibold text-[#1C130D] dark:text-[#F5EDE5]">
                        {edu.institution}
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1 font-mono">
                        <Calendar size={12} />
                        <span>{edu.period}</span>
                      </span>
                    </div>

                    {edu.description && (
                      <p className="mt-2 text-xs leading-relaxed text-[#6B5E53] dark:text-[#A99A8E]">
                        {edu.description}
                      </p>
                    )}

                    {edu.achievements && (
                      <div className="mt-3.5 space-y-1">
                        {edu.achievements.map((ach, aIdx) => (
                          <div key={aIdx} className="flex items-start space-x-2 text-xs text-[#6B5E53] dark:text-[#A99A8E]">
                            <span className="text-[#D99A32] font-bold">•</span>
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Side: GPA Badges (if present) */}
                  {edu.gpa && (
                    <div className="flex h-fit w-fit items-center space-x-1.5 rounded-lg bg-emerald-50/50 border border-emerald-100 px-3 py-1.5 dark:bg-emerald-950/20 dark:border-emerald-900/30">
                      <Award size={14} className="text-emerald-700 dark:text-emerald-400" />
                      <div className="text-right">
                        <span className="block text-[9px] font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">GPA SECURED</span>
                        <span className="font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300">
                          {edu.gpa} <span className="text-[10px] text-emerald-600 dark:text-emerald-400">/ {edu.gradeMax}</span>
                        </span>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
