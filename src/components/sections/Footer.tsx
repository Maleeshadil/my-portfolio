import { Mail, Phone, MapPin } from "lucide-react";
import { socialLinks } from "../../data/scoilMediaLinks";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#portfolio" },
    { name: "Certifications", href: "#certifications" },
    { name: "Badges", href: "#badges" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-[#04070f] text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Column 1 - Brand */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Maleesha Dilshan
            </h3>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-[44ch]">
              Software Engineer specializing in Full Stack &amp; Backend
              Development (MERN Stack, Laravel). Building modern, scalable, and
              user-focused web applications.
            </p>
            <div className="flex gap-3 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="min-w-[42px] min-h-[42px] inline-flex items-center justify-center bg-slate-900 border border-slate-800 rounded-xl text-slate-300 hover:text-white hover:border-blue-500/40 hover:bg-blue-500/10 transition-colors"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors inline-block py-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contact */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-4">
              Contact Info
            </h3>
            <div className="space-y-3 text-sm sm:text-base">
              <a
                href="mailto:maleeshadil77@gmail.com"
                className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors"
              >
                <Mail size={17} className="text-blue-400 shrink-0" />
                <span className="break-all">maleeshadil77@gmail.com</span>
              </a>
              <a
                href="tel:+94742133196"
                className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors"
              >
                <Phone size={17} className="text-blue-400 shrink-0" />
                <span>+94 74 213 3196</span>
              </a>
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin size={17} className="text-blue-400 shrink-0" />
                <span>Ratnapura, Sri Lanka</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/80 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500">
          <p>© {currentYear} Maleesha Dilshan. All rights reserved.</p>
          <p className="font-mono">Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};
