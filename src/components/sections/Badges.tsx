import { motion } from "framer-motion";
import { Section, SectionHeader } from "../ui/Section";
import { Card } from "../ui/Card";
import { badges } from "../../data/portfolio";

export const Badges = () => {
  return (
    <Section id="badges" className="bg-slate-950/50 border-y border-slate-800/60">
      <SectionHeader
        eyebrow="Achievements"
        title="Earned"
        accent="Badges"
        subtitle="Recognition badges earned through DevOps, API, and open-source learning challenges."
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
        {badges.map((badge, index) => (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
            viewport={{ once: true, margin: "-40px" }}
            className="h-full"
          >
            <Card className="h-full flex flex-col items-center text-center p-4 sm:p-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-white p-2 shadow-lg mb-4 shrink-0">
                <img
                  src={badge.imageUrl}
                  alt={badge.title}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>

              <h3 className="text-sm font-bold text-white mb-1 leading-snug">
                {badge.title}
              </h3>

              <p className="text-blue-400 font-medium text-xs mb-1">
                {badge.issuer}
              </p>

              <span className="text-[11px] font-mono text-slate-400 mb-2">
                {badge.year}
              </span>

              <p className="text-slate-400 text-xs leading-relaxed mt-auto">
                {badge.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
