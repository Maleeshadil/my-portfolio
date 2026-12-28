import { useState, type ComponentType } from "react";
import {
  Code2,
  Database,
  Wrench,
  Globe,
  Server,
  Smartphone,
  GitBranch,
  Palette,
  Monitor,
  LayoutGrid,
} from "lucide-react";
import { motion } from "framer-motion";
import { skillCategories } from "../../data/portfolio";
import { Section, SectionHeader } from "../ui/Section";

const skillIcons: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  "HTML5/CSS3": Globe,
  JavaScript: Code2,
  React: Code2,
  "Tailwind CSS": Palette,
  Bootstrap: Palette,
  "UI/UX Design": Monitor,
  "Node.js": Server,
  "Express.js": Server,
  Laravel: Server,
  PHP: Server,
  Java: Code2,
  Python: Code2,
  "C#": Code2,
  MongoDB: Database,
  MySQL: Database,
  Firebase: Database,
  "RESTful APIs": Server,
  "Git/GitHub": GitBranch,
  "Visual Studio Code": Code2,
  "Android Studio": Smartphone,
  Postman: Wrench,
};

const categories = [
  { id: "all", name: "All Skills", icon: LayoutGrid },
  { id: "frontend", name: "Frontend", icon: Globe },
  { id: "backend", name: "Backend", icon: Server },
  { id: "tools", name: "Tools", icon: Wrench },
];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const skills = skillCategories.flatMap((category) => category.skills);

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Tech Stack"
        title="My"
        accent="Skills"
        subtitle="Technologies, frameworks, and tools I use to design and build reliable software."
      />

      {/* Mobile & Tablet Horizontal Filter Pills */}
      <div
        role="tablist"
        aria-label="Skill categories"
        className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6"
      >
        {categories.map((category) => {
          const IconComponent = category.icon;
          const count =
            category.id === "all"
              ? skills.length
              : skills.filter((s) => s.category === category.id).length;
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category.id)}
              className={`min-h-[42px] px-4 py-2 rounded-full text-sm font-medium inline-flex items-center gap-2 shrink-0 transition-all cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                  : "bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white"
              }`}
            >
              <IconComponent size={16} />
              <span>{category.name}</span>
              <span
                className={`text-xs font-mono px-1.5 py-0.5 rounded-full ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 sticky top-24">
          <div className="bg-slate-900/75 backdrop-blur-md rounded-2xl p-5 border border-slate-800/90 shadow-xl">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2 px-2">
              <Code2 size={16} className="text-blue-400" />
              Categories
            </h3>
            <div role="tablist" aria-label="Skill categories" className="space-y-1.5">
              {categories.map((category) => {
                const IconComponent = category.icon;
                const count =
                  category.id === "all"
                    ? skills.length
                    : skills.filter((s) => s.category === category.id).length;
                const isActive = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`cursor-pointer w-full min-h-[44px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <IconComponent
                      size={18}
                      className={isActive ? "text-white" : "text-blue-400"}
                    />
                    <span className="flex-1">{category.name}</span>
                    <span
                      className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Skills Cards Grid */}
        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {filteredSkills.map((skill) => {
            const IconComponent = skillIcons[skill.name] || Code2;

            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="group bg-slate-900/70 backdrop-blur-md rounded-2xl p-5 border border-slate-800/90 hover:border-blue-500/40 hover:bg-slate-900/90 transition-all duration-200"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-colors duration-200">
                    <IconComponent size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-white text-base truncate">
                      {skill.name}
                    </h4>
                    <p className="text-xs text-slate-400 capitalize font-mono">
                      {skill.category}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-semibold text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-md">
                    {skill.level}%
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${skill.name} proficiency`}
                  className="w-full bg-slate-800 rounded-full h-2 overflow-hidden"
                >
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
