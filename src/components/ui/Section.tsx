import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export const Section = ({ children, id, className = "" }: SectionProps) => {
  return (
    <motion.section
      id={id}
      className={`py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: "-60px" }}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </motion.section>
  );
};

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  align?: "center" | "left";
}

export const SectionHeader = ({
  eyebrow,
  title,
  accent,
  subtitle,
  align = "center",
}: SectionHeaderProps) => {
  const isCenter = align === "center";

  return (
    <div
      className={`mb-10 sm:mb-14 ${
        isCenter ? "text-center mx-auto max-w-2xl" : "text-left"
      }`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-fluid-h2 font-bold text-white mb-3">
        {title}{" "}
        {accent && (
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
            {accent}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          className={`text-slate-400 text-base sm:text-lg leading-relaxed ${
            isCenter ? "mx-auto max-w-[60ch]" : "max-w-[60ch]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
