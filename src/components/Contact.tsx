import React, { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send, Sparkles, AlertCircle, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import emailjs from '@emailjs/browser';
import { PERSONAL_INFO } from "../data";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyValue = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(label);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setErrorMessage("Please ensure all required fields are filled.");
      setStatus("error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("submitting");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS configuration is missing in environment variables.");
      setErrorMessage("Failed to send message. Please try again.");
      setStatus("error");
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        publicKey
      );

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Failed to send email via EmailJS:", error);
      setErrorMessage("Failed to send message. Please try again.");
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-white py-20 transition-colors duration-300 dark:bg-[#160F0C]"
    >
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#C4512D]/5 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="space-y-4 text-center md:mx-auto md:max-w-2xl mb-16">
          <div className="flex items-center justify-center space-x-2 text-[#C4512D] dark:text-[#D99A32]">
            <span className="h-1 w-6 rounded-full bg-[#C4512D] dark:bg-[#D99A32]" />
            <span className="font-mono text-xs font-semibold tracking-wider uppercase">07 / Coordination</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1C130D] sm:text-4xl dark:text-[#F5EDE5]">
            Let's Build Something Amazing Together.
          </h2>
          <p className="text-base text-[#6B5E53] dark:text-[#A99A8E]">
            Have an open internship slot, an engineering vacancy, or a product idea? Drop a line below!
          </p>
        </div>

        {/* DETAILS GRID */}
        <div className="grid gap-8 lg:grid-cols-12">
          
          {/* LEFT CHANNELS DETAIL COLUMN */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#EAE0D5] bg-[#FAF6F0]/40 p-6 dark:border-[#332219] dark:bg-[#211610]">
              <h3 className="font-display text-lg font-bold text-[#1C130D] dark:text-[#F5EDE5] mb-6">
                Direct Touchpoint Channels
              </h3>

              <div className="space-y-6">
                
                {/* Email block */}
                <div className="group flex items-start space-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FDF1EB] text-[#C4512D] dark:bg-[#C4512D]/15 dark:text-[#D99A32]">
                    <Mail size={18} />
                  </div>
                  <div className="flex-1">
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6B5E53] dark:text-[#A99A8E]">Email Address</span>
                    <button
                      type="button"
                      onClick={() => handleCopyValue(PERSONAL_INFO.email, "Email")}
                      className="mt-0.5 text-sm font-semibold text-[#1C130D] hover:text-[#C4512D] dark:text-[#F5EDE5] dark:hover:text-[#D99A32] text-left cursor-pointer"
                    >
                      {PERSONAL_INFO.email}
                    </button>
                    <span className="block text-[10px] text-[#6B5E53] dark:text-[#A99A8E] mt-0.5">
                      {copiedId === "Email" ? "✓ Copied!" : "Click to copy address"}
                    </span>
                  </div>
                </div>

                {/* Telephone block */}
                <div className="group flex items-start space-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FEF6E9] text-[#D99A32] dark:bg-[#D99A32]/15 dark:text-[#D99A32]">
                    <Phone size={18} />
                  </div>
                  <div className="flex-1">
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6B5E53] dark:text-[#A99A8E]">Direct Whatsapp / Mob</span>
                    <button
                      type="button"
                      onClick={() => handleCopyValue(PERSONAL_INFO.phone, "Phone")}
                      className="mt-0.5 text-sm font-semibold text-[#1C130D] hover:text-[#D99A32] dark:text-[#F5EDE5] dark:hover:text-[#D99A32] text-left cursor-pointer"
                    >
                      {PERSONAL_INFO.phone}
                    </button>
                    <span className="block text-[10px] text-[#6B5E53] dark:text-[#A99A8E] mt-0.5">
                      {copiedId === "Phone" ? "✓ Copied!" : "Click to copy number"}
                    </span>
                  </div>
                </div>

                {/* Coordinates Location */}
                <div className="group flex items-start space-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FDF1EB] text-[#C4512D] dark:bg-[#C4512D]/15 dark:text-[#D99A32]">
                    <MapPin size={18} />
                  </div>
                  <div className="flex-1">
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-[#6B5E53] dark:text-[#A99A8E]">Primary Core Base</span>
                    <p className="mt-0.5 text-sm font-semibold text-[#1C130D] dark:text-[#F5EDE5]">
                      {PERSONAL_INFO.location}
                    </p>
                    <span className="block text-[10px] text-[#6B5E53] dark:text-[#A99A8E] mt-0.5">Available for relocation</span>
                  </div>
                </div>

              </div>

              {/* Social Channels Row */}
              <div className="mt-8 pt-6 border-t border-[#EAE0D5] dark:border-[#332219]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B5E53] dark:text-[#A99A8E] mb-4">
                  Global Professional Channels
                </h4>
                <div className="flex items-center space-x-2.5">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EAE0D5] bg-white text-[#6B5E53] hover:bg-[#FDF1EB] hover:text-[#C4512D] dark:border-[#332219] dark:bg-[#160F0C] dark:text-[#A99A8E] dark:hover:bg-[#2A1D16] dark:hover:text-[#D99A32]"
                    title="Github"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EAE0D5] bg-white text-[#6B5E53] hover:bg-[#FDF1EB] hover:text-[#C4512D] dark:border-[#332219] dark:bg-[#160F0C] dark:text-[#A99A8E] dark:hover:bg-[#2A1D16] dark:hover:text-[#D99A32]"
                    title="LinkedIn"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href={PERSONAL_INFO.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#EAE0D5] bg-white text-[#6B5E53] hover:bg-[#FDF1EB] hover:text-[#C4512D] dark:border-[#332219] dark:bg-[#160F0C] dark:text-[#A99A8E] dark:hover:bg-[#2A1D16] dark:hover:text-[#D99A32]"
                    title="Follow on X"
                  >
                    <span className="font-mono text-xs font-bold">𝕏</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT CONTACT FORM COLUMN */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#EAE0D5] bg-white p-6 shadow-xs backdrop-blur-md dark:border-[#332219] dark:bg-[#211610]">
              
              {status === "success" ? (
                /* DELIGHTFUL SUCCESS STATE NOTIFICATION */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 dark:bg-emerald-950/30">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1C130D] dark:text-[#F5EDE5]">
                    Message sent successfully.
                  </h3>
                  <p className="max-w-md mx-auto text-xs text-[#6B5E53] dark:text-[#A99A8E] leading-relaxed">
                    Thank you for coordinating, Md Mahfuj Al Hossain Khan will receive your submission directly. An active response window takes 4-12 hours!
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 rounded-xl border border-[#EAE0D5] bg-white px-5 py-2 text-xs font-semibold text-[#1C130D] hover:bg-[#FAF6F0] dark:border-[#332219] dark:bg-[#160F0C] dark:text-[#F5EDE5] dark:hover:bg-[#2A1D16] cursor-pointer"
                  >
                    Send Another Response
                  </button>
                </motion.div>
              ) : (
                /* INTERACTIVE FORM SCHEMA */
                <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                  
                  {status === "error" && (
                    <div className="flex items-center space-x-2 rounded-xl bg-red-50 p-3 text-xs text-red-650 border border-red-100 dark:bg-red-950/20 dark:border-red-900/30 dark:text-red-400 animate-shake">
                      <AlertCircle size={14} className="shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Name block */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#6B5E53] dark:text-[#A99A8E] font-bold block">
                        Your Name <span className="text-[#C4512D]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-[#EAE0D5] bg-[#FAF6F0]/30 px-4 py-2.8 text-xs text-[#1C130D] outline-none transition-all focus:border-[#C4512D] focus:bg-white dark:border-[#332219] dark:bg-[#160F0C] dark:text-[#F5EDE5] dark:focus:border-[#D99A32] dark:focus:bg-[#160F0C]"
                        required
                      />
                    </div>

                    {/* Email block */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-[#6B5E53] dark:text-[#A99A8E] font-bold block">
                        Email Address <span className="text-[#C4512D]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="johndoe@company.com"
                        className="w-full rounded-xl border border-[#EAE0D5] bg-[#FAF6F0]/30 px-4 py-2.8 text-xs text-[#1C130D] outline-none transition-all focus:border-[#C4512D] focus:bg-white dark:border-[#332219] dark:bg-[#160F0C] dark:text-[#F5EDE5] dark:focus:border-[#D99A32] dark:focus:bg-[#160F0C]"
                        required
                      />
                    </div>
                  </div>

                  {/* Subject block */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-[#6B5E53] dark:text-[#A99A8E] font-bold block">
                      Subject <span className="text-[#C4512D]">*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Internship Proposal / Project Discussion"
                      className="w-full rounded-xl border border-[#EAE0D5] bg-[#FAF6F0]/30 px-4 py-2.8 text-xs text-[#1C130D] outline-none transition-all focus:border-[#C4512D] focus:bg-white dark:border-[#332219] dark:bg-[#160F0C] dark:text-[#F5EDE5] dark:focus:border-[#D99A32] dark:focus:bg-[#160F0C]"
                      required
                    />
                  </div>

                  {/* Message body block */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-[#6B5E53] dark:text-[#A99A8E] font-bold block">
                      Message Content <span className="text-[#C4512D]">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      placeholder="Hi Mahfuj, I viewed your portfolio and we'd love to invite you for an interview regarding the Full Stack Developer internship..."
                      className="w-full rounded-xl border border-[#EAE0D5] bg-[#FAF6F0]/30 px-4 py-2.8 text-xs text-[#1C130D] outline-none transition-all focus:border-[#C4512D] focus:bg-white dark:border-[#332219] dark:bg-[#160F0C] dark:text-[#F5EDE5] dark:focus:border-[#D99A32] dark:focus:bg-[#160F0C] resize-none"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group flex w-full items-center justify-center space-x-2 rounded-xl bg-[#C4512D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B04322] shadow-[0_4px_16px_rgba(196,81,45,0.25)] disabled:opacity-50 select-none cursor-pointer"
                  >
                    <Send size={14} className={status === "submitting" ? "animate-pulse" : ""} />
                    <span>{status === "submitting" ? "Sending..." : "Submit Coordination"}</span>
                  </button>

                  <p className="text-[10px] font-mono text-center text-[#6B5E53] dark:text-[#A99A8E] pt-1">
                    🔒 SSL encrypted pipeline connection
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
