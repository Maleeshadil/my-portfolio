import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#portfolio" },
  { name: "Certifications", href: "#certifications" },
  { name: "Badges", href: "#badges" },
  { name: "Contact", href: "#contact" },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const drawerRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setIsOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
    }
    setIsOpen(false);
  };

  const handleDrawerClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
      closeDrawer();
    }
  };

  const handleNavClick = (href: string) => {
    setActiveSection(href);
    closeDrawer();
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#060913]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/25"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-[72px]">
            {/* Brand */}
            <a
              href="#home"
              className="group inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-lg px-1"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-sm font-mono font-bold text-white shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform">
                MD
              </span>
              <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                Maleesha Dilshan
              </span>
            </a>

            {/* Desktop Menu */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-1 bg-slate-900/60 border border-slate-800/80 rounded-full px-2 py-1.5 backdrop-blur-md"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setActiveSection(item.href)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      isActive
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200 hover:text-white hover:border-blue-500/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Native <dialog> Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Navigation menu"
        onClick={handleDrawerClick}
        onClose={() => setIsOpen(false)}
        className="app-dialog m-0 ml-auto h-[100dvh] max-h-none w-[min(20rem,84dvw)] max-w-none bg-transparent p-0 border-0 overflow-visible"
      >
        <nav
          ref={sheetRef}
          className="h-full w-full bg-[#0b1120]/95 backdrop-blur-xl border-l border-slate-800 p-6 flex flex-col justify-between shadow-2xl"
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-slate-800/80">
              <span className="text-base font-bold text-white tracking-tight">
                Navigation
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                autofocus
                aria-label="Close navigation menu"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <X size={20} />
              </button>
            </div>

            <ul className="mt-6 space-y-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className={`min-h-[46px] px-4 py-2.5 rounded-xl flex items-center justify-between text-base font-medium transition-colors ${
                        isActive
                          ? "bg-blue-600/20 text-blue-300 border border-blue-500/30"
                          : "text-slate-300 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight size={16} className="opacity-60" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-6 border-t border-slate-800/80">
            <a
              href="/Maleesha_Dilshan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeDrawer}
              className="min-h-[46px] w-full inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium text-sm shadow-lg shadow-blue-600/25"
            >
              Download CV
            </a>
          </div>
        </nav>
      </dialog>
    </>
  );
};
