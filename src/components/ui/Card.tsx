import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export const Card = ({
  children,
  className = "",
  hover = true,
  onClick,
}: CardProps) => {
  return (
    <motion.div
      onClick={onClick}
      className={`relative bg-slate-900/70 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-slate-800/90 shadow-xl shadow-black/20 transition-colors duration-300 ${
        hover ? "hover:border-blue-500/35 hover:bg-slate-900/90" : ""
      } ${className}`}
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};
