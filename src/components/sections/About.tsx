import { motion } from "framer-motion";
import { Section, SectionHeader } from "../ui/Section";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Download, GraduationCap, Code2, Layers, Award } from "lucide-react";
import { fadeInLeft, fadeInRight } from "../../utils/animations";

const highlights = [
  { icon: Code2, label: "Core Stack", value: "MERN & Laravel" },
  { icon: Layers, label: "Projects Built", value: "9+ Full-Stack" },
  { icon: Award, label: "Credentials", value: "10+ Certified" },
];

export const About = () => {
  const handleDownloadCV = () => {
    window.open("/Maleesha_Dilshan_CV.pdf", "_blank");
  };

  return (
    <Section id="about" className="bg-slate-950/50 border-y border-slate-800/60">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Bio & Highlights */}
        <motion.div {...fadeInLeft} className="lg:col-span-7 space-y-6">
          <SectionHeader
            eyebrow="About Me"
            title="Building scalable"
            accent="web solutions"
            align="left"
          />

          <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed max-w-[62ch]">
            <p>
              I am a passionate Software Engineer focused on building modern,
              scalable, and user-focused web applications. I enjoy turning
              ideas into practical solutions through clean, efficient, and
              maintainable code.
            </p>
            <p>
              Currently, I specialize in Full Stack and Backend Development
              using the <strong className="text-white font-semibold">MERN Stack</strong>{" "}
              (MongoDB, Express, React, Node.js) and{" "}
              <strong className="text-white font-semibold">Laravel</strong>. Through
              academic and client-based team projects, I have built responsive
              interfaces, RESTful APIs, and database-driven systems, and I am
              actively seeking opportunities to contribute to impactful
              engineering teams.
            </p>
          </div>

          {/* Quick Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/90"
              >
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                  <item.icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">{item.label}</p>
                  <p className="text-sm font-semibold text-white truncate">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Button onClick={handleDownloadCV} size="md">
              <Download size={18} />
              Download CV
            </Button>
          </div>
        </motion.div>

        {/* Right: Education Timeline Card */}
        <motion.div {...fadeInRight} className="lg:col-span-5">
          <Card hover={false} className="p-6 sm:p-8">
            <div className="flex items-center gap-4 mb-7 pb-5 border-b border-slate-800/80">
              <div className="p-3 bg-blue-500/15 border border-blue-500/20 rounded-xl">
                <GraduationCap size={26} className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  Education
                </h3>
                <p className="text-sm text-slate-400">Academic Background</p>
              </div>
            </div>

            <div className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-slate-800">
              <div className="relative pl-7">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-blue-500 ring-4 ring-blue-500/20"
                />
                <span className="inline-block text-xs font-mono text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full mb-2">
                  2023 – 2025
                </span>
                <h4 className="text-base sm:text-lg font-semibold text-white leading-snug">
                  BTEC HND in Computing (Software Engineering)
                </h4>
                <p className="text-sm text-blue-300 font-medium mt-1">
                  Pearson · ESOFT Metro Campus
                </p>
              </div>

              <div className="relative pl-7">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-indigo-400 ring-4 ring-indigo-500/20"
                />
                <span className="inline-block text-xs font-mono text-indigo-300 bg-indigo-500/10 px-2.5 py-0.5 rounded-full mb-2">
                  2022
                </span>
                <h4 className="text-base sm:text-lg font-semibold text-white leading-snug">
                  Trainee – Full Stack Developer Programme
                </h4>
                <p className="text-sm text-slate-300 font-medium mt-1">
                  University of Moratuwa · Open Learning Platform
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
};
