import React, { useState, useEffect } from "react";
import { 
  Github, ExternalLink, ShieldAlert, Cpu, CheckCircle2, 
  Map, DollarSign, Activity, Terminal, Truck, ShoppingCart
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS, Project } from "../data";
import profastImg from "../../assets/image.png";

export const Projects: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("profast");
  
  const activeProject = PROJECTS.find(p => p.id === selectedProjectId) || PROJECTS[0];

  return (
    <section
      id="projects"
      className="relative bg-white py-20 transition-colors duration-300 dark:bg-[#160F0C]"
    >
      <div className="absolute top-1/3 left-1/3 h-96 w-96 rounded-full bg-[#C4512D]/5 blur-[120px] dark:bg-[#C4512D]/5 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-[#C4512D] dark:text-[#D99A32]">
              <span className="h-1 w-6 rounded-full bg-[#C4512D] dark:bg-[#D99A32]" />
              <span className="font-mono text-xs font-semibold tracking-wider uppercase">03 / Case Studies</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1C130D] sm:text-4xl dark:text-[#F5EDE5]">
              Selected Engineered Products
            </h2>
          </div>
          <p className="mt-2 max-w-sm text-sm text-[#6B5E53] dark:text-[#A99A8E] md:mt-0">
            Click on headings to cycle between major full-stack applications. Each represents a unique architectural focus.
          </p>
        </div>

        {/* PROJECTS TAB CAPTION SELECTORS */}
        <div className="flex flex-wrap gap-2 border-b border-[#EAE0D5] pb-5 dark:border-[#332219]">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProjectId(project.id)}
              className={`relative rounded-xl px-4 py-2.5 text-left transition-all border ${
                selectedProjectId === project.id
                  ? "bg-[#FDF1EB] border-[#F4D3C2] shadow-[0_4px_12px_rgba(196,81,45,0.06)] dark:bg-[#211610] dark:border-[#C4512D]/40"
                  : "border-transparent hover:bg-[#FAF6F0] dark:hover:bg-[#211610]/60"
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-tr ${project.accentColor}`} />
                <span className="text-sm font-bold text-[#1C130D] dark:text-[#F5EDE5]">{project.title}</span>
              </div>
              <span className={`block mt-0.5 ml-5 text-[10px] ${selectedProjectId === project.id ? "text-[#C4512D] dark:text-[#D99A32]" : "text-[#6B5E53] dark:text-[#A99A8E]"}`}>
                {project.subtitle}
              </span>
            </button>
          ))}
        </div>

        {/* HERO FEATURED MAIN CONTAINER: Stagger Reveal */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid gap-10 lg:grid-cols-12"
            >
              
              {/* LEFT HALF DETAILS */}
              <div className="space-y-6 lg:col-span-6">
                <div>
                  <span className="rounded-full bg-[#FDF1EB] px-2.5 py-1 text-xs font-bold text-[#C4512D] dark:bg-[#C4512D]/15 dark:text-[#D99A32]">
                    {activeProject.type}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-[#1C130D] dark:text-[#F5EDE5] sm:text-3xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#6B5E53] dark:text-[#A99A8E]">
                    {activeProject.subtitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#6B5E53] dark:text-[#A99A8E]">
                  {activeProject.longDescription}
                </p>

                {/* PROJECT STATS CARDS */}
                <div className="grid grid-cols-3 gap-3">
                  {activeProject.stats.map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-[#EAE0D5] bg-[#FAF6F0]/50 p-3 text-center dark:border-[#332219] dark:bg-[#211610]/80">
                      <p className="font-display text-xs font-bold text-[#1C130D] dark:text-[#F5EDE5]">{stat.value}</p>
                      <p className="mt-0.5 text-[9px] text-[#6B5E53] dark:text-[#A99A8E] uppercase tracking-wider">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* TECHNOLOGIES TAGS */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C130D] dark:text-[#F5EDE5]">
                    Tech Stack Composition
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[...activeProject.frontendTech, ...activeProject.backendTech, ...activeProject.databaseTech, ...activeProject.additionalTech].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white border border-[#EAE0D5] px-2 py-0.8 text-[11px] font-medium text-[#6B5E53] dark:bg-[#211610] dark:border-[#332219] dark:text-[#A99A8E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* ARCHITECTURE SUMMARY */}
                <div className="rounded-xl border border-[#EAE0D5] bg-[#FAF6F0]/50 p-4 dark:border-[#332219] dark:bg-[#211610]/50">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#C4512D] dark:text-[#D99A32] font-bold mb-1">
                    System Architecture
                  </p>
                  <p className="text-xs text-[#6B5E53] dark:text-[#A99A8E]">
                    {activeProject.architecture}
                  </p>
                </div>

                {/* CHALLENGES & SOLUTIONS BOX */}
                <div className="space-y-3.5 rounded-2xl border border-dashed border-[#EAE0D5] bg-white/40 p-5 dark:border-[#332219] dark:bg-[#211610]/40">
                  <h4 className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#C4512D] dark:text-[#D99A32]">
                    <ShieldAlert size={14} />
                    <span>Technical Challenge Solved</span>
                  </h4>

                  <ul className="space-y-3">
                    {activeProject.challenges.map((challenge, index) => (
                      <li key={index} className="space-y-1">
                        <div className="flex items-start space-x-2">
                          <span className="mt-1 text-[10px] text-[#C4512D] font-bold">⛔</span>
                          <span className="text-xs font-medium text-[#1C130D] dark:text-[#F5EDE5] leading-snug">
                            {challenge}
                          </span>
                        </div>
                        {activeProject.solutions[index] && (
                          <div className="ml-5 flex items-start space-x-2">
                            <CheckCircle2 size={12} className="mt-0.5 text-emerald-500" />
                            <span className="text-xs text-[#6B5E53] dark:text-[#A99A8E]">
                              {activeProject.solutions[index]}
                            </span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* LIVE AND GITHUB CTA */}
                <div className="flex items-center space-x-3 pt-2">
                  <a
                    href={activeProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 rounded-xl bg-[#C4512D] px-4.5 py-2.8 text-xs font-bold text-white transition-colors hover:bg-[#B04322] dark:bg-[#C4512D] dark:text-white cursor-pointer"
                  >
                    <ExternalLink size={14} />
                    <span>Launch Live App</span>
                  </a>
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 rounded-xl border border-[#EAE0D5] bg-white px-4.5 py-2.8 text-xs font-bold text-[#1C130D] hover:bg-[#FAF6F0] dark:border-[#332219] dark:bg-[#211610] dark:text-[#F5EDE5] dark:hover:bg-[#2A1D16] cursor-pointer"
                  >
                    <Github size={14} />
                    <span>Source Repository</span>
                  </a>
                </div>

              </div>

              {/* RIGHT HALF: HIGH-FIDELITY CSS INTERACTIVE LAPTOP */}
              <div className="flex items-center justify-center lg:col-span-6">
                <div className="relative w-full max-w-[480px]">
                  
                  {/* Laptop Bezel */}
                  <div className="relative overflow-hidden rounded-t-2xl border-[10px] border-gray-900 bg-gray-950 shadow-2xl">
                    
                    {/* Screen Viewport Context */}
                    <div className="relative aspect-video w-full overflow-hidden bg-gray-900 text-white">
                      
                      {activeProject.id === "profast" ? (
                        /* PROFAST IMAGE SCREENSHOT */
                        <img 
                          src={profastImg}
                          alt="ProFast Application Screenshot"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : activeProject.id === "triplance" ? (
                        /* TRIPLANCE SOCIAL FLOW SIMULATION */
                        <div className="flex h-full w-full flex-col bg-gray-950 p-4 justify-between">
                          <div className="flex items-center justify-between border-b border-[#332219] pb-2 mb-2">
                            <span className="font-display font-bold text-xs">Triplance Defence Dashboard</span>
                            <span className="rounded bg-[#C4512D]/20 text-[#D99A32] px-1.5 py-0.5 text-[8px] font-mono border border-[#C4512D]/40">SSL_ACTIVE</span>
                          </div>

                          <div className="grid grid-cols-2 gap-3 flex-1 align-center">
                            {/* Feed Mock */}
                            <div className="rounded-lg border border-[#332219] bg-[#211610]/80 p-2.5 space-y-2">
                              <div className="flex items-center space-x-1.5">
                                <div className="h-4 w-4 rounded-full bg-[#C4512D]" />
                                <span className="text-[8px] font-bold text-gray-100">sajid_tourist</span>
                              </div>
                              <p className="text-[8px] text-gray-400">Just booked the Cox's Bazar adventure tour! Highly recommend the PostgreSQL lookup system!</p>
                              <div className="h-10 rounded bg-gray-800 overflow-hidden relative flex items-center justify-center">
                                <span className="text-[8px] text-gray-500">Cloudinary Asset</span>
                              </div>
                            </div>
                            
                            {/* Booking Mock */}
                            <div className="rounded-lg border border-gray-800 bg-gray-900/60 p-2.5 space-y-2 flex flex-col justify-between">
                              <div>
                                <span className="text-[8px] text-gray-500 uppercase tracking-widest block">Selected Tour</span>
                                <span className="text-[9px] font-bold text-white block">Sajek Valley Package</span>
                              </div>

                              <div className="bg-gray-950 border border-gray-800 rounded p-1.5 flex justify-between items-center">
                                <span className="text-[8px] text-gray-400">Fee: BDT 4,500</span>
                                <span className="text-[8px] text-emerald-400 font-bold">Paid</span>
                              </div>
                            </div>
                          </div>

                          <div className="text-[8px] font-mono text-gray-500 mt-2 text-right">
                            Prisma Client Queries: 3 active pools
                          </div>
                        </div>
                      ) : (
                        /* SWIFTCART RETAIL VIEW MOCK */
                        <div className="flex h-full w-full flex-col bg-gray-950 p-4">
                          <div className="flex items-center justify-between border-b border-gray-800 pb-2 mb-2">
                            <span className="font-display font-medium text-xs flex items-center">
                              <ShoppingCart size={11} className="mr-1 text-emerald-400" /> SwiftCart Store
                            </span>
                            <div className="flex space-x-1 items-center">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              <span className="text-[8px] text-gray-400 font-mono">Cart: 2 items</span>
                            </div>
                          </div>

                          {/* Catalog listing mockup */}
                          <div className="grid grid-cols-2 gap-2.5 flex-1">
                            <div className="rounded border border-gray-800 p-2 flex flex-col justify-between">
                              <div className="h-12 rounded bg-gray-900 flex items-center justify-center">
                                <span className="text-[9px] text-gray-500 font-serif">Product Image</span>
                              </div>
                              <div className="mt-1">
                                <span className="text-[8px] font-bold block truncate">Developer Mechanic Keyboard</span>
                                <span className="text-[8px] text-emerald-400 font-mono font-bold">$129.00</span>
                              </div>
                            </div>

                            <div className="rounded border border-gray-800 p-2 flex flex-col justify-between">
                              <div className="h-12 rounded bg-gray-900 flex items-center justify-center">
                                <span className="text-[9px] text-gray-500 font-serif">Product Image</span>
                              </div>
                              <div className="mt-1">
                                <span className="text-[8px] font-bold block truncate">Ortholinear Comfort Mouse</span>
                                <span className="text-[8px] text-emerald-400 font-mono font-bold">$89.00</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>
                  </div>

                  {/* Laptop Base (Keyboard Plate) */}
                  <div className="relative h-[10px] w-[108%] -ml-[4%] bg-gray-700 dark:bg-gray-800 rounded-b-xl border-t border-gray-600 shadow-md">
                    {/* Trackpad indentation notch */}
                    <div className="absolute left-1/2 -translate-x-[20px] top-0 h-[3px] w-[40px] bg-gray-900 rounded-b-md" />
                  </div>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
