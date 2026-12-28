export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" as const },
  viewport: { once: true, margin: "-50px" },
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -28 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.55, ease: "easeOut" as const },
  viewport: { once: true, margin: "-50px" },
};

export const fadeInRight = {
  initial: { opacity: 0, x: 28 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.55, ease: "easeOut" as const },
  viewport: { once: true, margin: "-50px" },
};

export const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.08,
    },
  },
  viewport: { once: true, margin: "-50px" },
};
