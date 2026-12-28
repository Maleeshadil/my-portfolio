import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "../ui/Section";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { projects } from "../../data/portfolio";
import { Project } from "../../types";
import { Github, ExternalLink, Eye, X } from "lucide-react";

const projectFilters = [
  { id: "all", label: "All Projects" },
  { id: "mern", label: "React / MERN" },
  { id: "php", label: "PHP / Laravel" },
  { id: "desktop", label: "C# / Desktop" },
];

const matchesFilter = (project: Project, filterId: string) => {
  if (filterId === "all") return true;
  const stack = project.techStack.join(" ").toLowerCase();
  if (filterId === "mern") return stack.includes("react") || stack.includes("node");
  if (filterId === "php") return stack.includes("php") || stack.includes("laravel");
  if (filterId === "desktop") return stack.includes("c#") || stack.includes("windows forms");
  return true;
};

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredProjects = projects.filter((p) => matchesFilter(p, activeFilter));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      setSelectedProject(null);
    }
  };

  return (
    <Section id="portfolio" className="bg-slate-950/50 border-y border-slate-800/60">
      <SectionHeader
        eyebrow="Selected Work"
        title="My"
        accent="Projects"
        subtitle="A collection of full-stack web apps, client solutions, and database-driven systems I have built."
      />

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects"
        className="flex flex-wrap items-center justify-center gap-2 mb-10"
      >
        {projectFilters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter.id)}
              className={`min-h-[40px] px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                  : "bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
            viewport={{ once: true, margin: "-40px" }}
            className="h-full"
          >
            <Card className="h-full flex flex-col p-0 overflow-hidden group">
              <div className="relative aspect-video overflow-hidden bg-slate-950 border-b border-slate-800/80">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="absolute top-3 right-3 min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg bg-slate-950/75 text-slate-200 border border-white/15 backdrop-blur-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-blue-600 hover:text-white cursor-pointer"
                >
                  <Eye size={16} />
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h3 className="text-fluid-h3 font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-400 mb-4 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-md text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded-md text-xs font-mono">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 mt-auto pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(project.githubUrl, "_blank")}
                    className="flex-1"
                  >
                    <Github size={16} />
                    Code
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedProject(project)}
                    className="flex-1"
                  >
                    <Eye size={16} />
                    Details
                  </Button>
                  {project.liveUrl && (
                    <Button
                      size="sm"
                      onClick={() => window.open(project.liveUrl, "_blank")}
                      className="flex-1"
                    >
                      <ExternalLink size={16} />
                      Live
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Accessible Native <dialog> Project Detail Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-modal-title"
        onClose={() => setSelectedProject(null)}
        onClick={handleBackdropClick}
        className="app-dialog m-auto w-[min(92vw,42rem)] max-h-[88dvh] rounded-2xl bg-[#0b1120] text-slate-100 border border-slate-800 p-0 shadow-2xl overflow-y-auto"
      >
        {selectedProject && (
          <div>
            <div className="relative aspect-video bg-slate-950 border-b border-slate-800">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                autofocus
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full bg-slate-950/80 text-white border border-white/15 backdrop-blur-md hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <h1
                id="project-modal-title"
                className="text-xl sm:text-2xl font-bold text-white"
              >
                {selectedProject.title}
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {selectedProject.description}
              </p>

              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                  Technologies Used
                </h2>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-md text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-800">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => window.open(selectedProject.githubUrl, "_blank")}
                >
                  <Github size={18} />
                  View Source / Project
                </Button>
                {selectedProject.liveUrl && (
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => window.open(selectedProject.liveUrl, "_blank")}
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </Section>
  );
};
