import React from "react";
import { Trophy, Cpu, HeartHandshake, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { ACTIVITIES } from "../data";

const ActivityIconMap: React.FC<{ icon: string; className?: string }> = ({ icon, className }) => {
  const finalClass = className || "h-6 w-6";
  switch (icon) {
    case "Trophy": return <Trophy className={`${finalClass} text-[#D99A32]`} />;
    case "Cpu": return <Cpu className={`${finalClass} text-[#C4512D]`} />;
    case "HeartHandshake": return <HeartHandshake className={`${finalClass} text-[#D99A32]`} />;
    default: return <Trophy className={finalClass} />;
  }
};

export const Activities: React.FC = () => {
  return (
    <section
      id="activities"
      className="relative bg-white py-20 transition-colors duration-300 dark:bg-[#160F0C]"
    >
      <div className="absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-[#C4512D]/5 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-[#C4512D] dark:text-[#D99A32]">
              <span className="h-1 w-6 rounded-full bg-[#C4512D] dark:bg-[#D99A32]" />
              <span className="font-mono text-xs font-semibold tracking-wider uppercase">05 / Social involvement</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1C130D] sm:text-4xl dark:text-[#F5EDE5]">
              Leadership & Team Engagement
            </h2>
          </div>
          <p className="mt-2 max-w-sm text-sm text-[#6B5E53] dark:text-[#A99A8E] md:mt-0">
            Fusing analytical algorithmic pursuits with community leadership and technical prototyping networks.
          </p>
        </div>

        {/* ACTIVITIES GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIVITIES.map((act, index) => (
            <motion.div
              key={act.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.15 } }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE0D5] bg-[#FAF6F0]/40 p-6 shadow-xs backdrop-blur-md transition-all hover:border-[#C4512D]/40 hover:shadow-lg dark:border-[#332219] dark:bg-[#211610] dark:hover:border-[#C4512D]/40"
            >
              {/* Subtle top decoration */}
              <div className="pointer-events-none absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#C4512D] to-[#D99A32] opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="space-y-4">
                {/* Header Icon & Role info */}
                <div className="flex items-center justify-between">
                  {/* Glowing Icon Frame */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-[#EAE0D5] shadow-sm transition-all duration-200 group-hover:scale-105 dark:bg-[#160F0C] dark:border-[#332219]">
                    <ActivityIconMap icon={act.icon} />
                  </div>
                  
                  {/* Period badge */}
                  <span className="font-mono text-[10px] text-[#6B5E53] dark:text-[#A99A8E]">
                    {act.period}
                  </span>
                </div>

                {/* Body details */}
                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-[#1C130D] dark:text-[#F5EDE5] group-hover:text-[#C4512D] dark:group-hover:text-[#D99A32] transition-colors">
                    {act.title}
                  </h3>
                  <p className="font-mono text-[10px] text-[#6B5E53] dark:text-[#A99A8E] font-semibold uppercase tracking-wider">
                    {act.role} @ {act.organization}
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-[#6B5E53] dark:text-[#A99A8E]">
                  {act.description}
                </p>
              </div>

              {/* Tag matrix elements */}
              <div className="mt-6 pt-4 border-t border-[#EAE0D5] dark:border-[#332219]">
                <div className="flex flex-wrap gap-1.5">
                  {act.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white border border-[#EAE0D5] px-2 py-0.5 text-[9px] font-bold text-[#6B5E53] dark:bg-[#160F0C] dark:border-[#332219] dark:text-[#A99A8E]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
