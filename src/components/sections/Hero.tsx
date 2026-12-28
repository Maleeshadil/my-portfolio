import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { ChevronDown, Download, Sparkles } from "lucide-react";
import { socialLinks } from "../../data/scoilMediaLinks";

export const Hero = () => {
  const scrollToProjects = () => {
    document
      .getElementById("portfolio")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-[100dvh] flex items-center justify-center relative overflow-hidden pt-20 pb-12 px-4 sm:px-6 lg:px-8"
    >
      {/* Subtle Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/4 -left-24 w-72 h-72 sm:w-96 sm:h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-24 w-72 h-72 sm:w-96 sm:h-96 bg-indigo-600/15 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
        <div className="flex flex-col items-center gap-6 sm:gap-8">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative"
          >
            <div className="p-1.5 rounded-full bg-gradient-to-tr from-blue-500 via-cyan-400 to-indigo-500 shadow-2xl shadow-blue-500/20">
              <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full overflow-hidden bg-slate-900 ring-4 ring-[#060913]">
                <img
                  src="/profile.jpeg"
                  alt="Maleesha Dilshan"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                />
              </div>
            </div>
          </motion.div>

          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-blue-500/10 text-blue-300 border border-blue-500/25 backdrop-blur-sm">
              <Sparkles size={14} className="text-blue-400" />
              Available for Full-Stack &amp; Frontend Opportunities
            </span>
          </motion.div>

          {/* Headline & Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="space-y-4 max-w-3xl"
          >
            <h1 className="text-fluid-h1 font-extrabold text-white tracking-tight">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Maleesha Dilshan
              </span>
            </h1>

            <p className="text-fluid-lead font-medium text-slate-300">
              Software Engineer · Full Stack &amp; Backend Developer
            </p>

            <p className="text-sm sm:text-base text-slate-400 max-w-[58ch] mx-auto leading-relaxed">
              Crafting scalable web applications, clean RESTful APIs, and modern
              digital experiences with the MERN Stack, JavaScript, and Laravel.
            </p>
          </motion.div>

          {/* CTAs & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col items-center gap-6 w-full"
          >
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Button onClick={scrollToProjects} size="lg">
                View My Work
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open("/Maleesha_Dilshan_CV.pdf", "_blank")}
              >
                <Download size={18} />
                Download CV
              </Button>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <social.icon />
                </a>
              ))}
            </div>

            <a
              href="#about"
              aria-label="Scroll to About section"
              className="mt-2 inline-flex items-center justify-center text-slate-400 hover:text-blue-400 transition-colors animate-bounce"
            >
              <ChevronDown size={24} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
