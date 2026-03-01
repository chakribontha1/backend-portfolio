/**
 * Projects Section — dynamically fetched from /api/projects.
 * Displays project cards with tech badges, links, and impact metrics.
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProjects } from "../hooks/useProjects";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

function ProjectCard({ project, index }) {
  const [ref, visible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="card p-7 group"
      aria-label={`Project: ${project.title}`}
    >
      {/* Card Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Folder icon */}
          <div className="w-10 h-10 border border-cyan/30 flex items-center justify-center group-hover:border-cyan/60 transition-colors duration-300">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-cyan">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
            </svg>
          </div>
          {project.featured && (
            <span className="font-mono text-xs text-amber border border-amber/30 px-2 py-0.5 uppercase tracking-wider">
              Featured
            </span>
          )}
        </div>
        {/* Links */}
        <div className="flex gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="text-text-secondary hover:text-cyan transition-colors duration-200"
            >
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live demo"
              className="text-text-secondary hover:text-cyan transition-colors duration-200"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className="font-display font-700 text-xl text-text-primary mb-3 group-hover:text-cyan transition-colors duration-200">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-text-secondary font-body text-sm leading-relaxed mb-4 line-clamp-3">
        {project.description}
      </p>

      {/* Impact Metrics */}
      {project.stats && (
        <div className="flex flex-wrap gap-4 mb-5 p-3 bg-cyan/5 border border-cyan/10">
          {project.stats.improvement && (
            <div className="flex items-center gap-2 font-mono text-xs text-amber">
              <span>↑</span> {project.stats.improvement}
            </div>
          )}
          {project.stats.users && (
            <div className="flex items-center gap-2 font-mono text-xs text-cyan">
              <span>◆</span> {project.stats.users}
            </div>
          )}
        </div>
      )}

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2">
        {project.techStack?.map((tech) => (
          <span key={tech} className="tech-badge">{tech}</span>
        ))}
      </div>
    </motion.article>
  );
}

// Loading skeleton
function ProjectSkeleton() {
  return (
    <div className="card p-7 animate-pulse">
      <div className="flex gap-3 mb-4">
        <div className="w-10 h-10 bg-surface" />
      </div>
      <div className="h-6 bg-surface w-2/3 mb-3" />
      <div className="space-y-2 mb-4">
        <div className="h-3 bg-surface w-full" />
        <div className="h-3 bg-surface w-5/6" />
        <div className="h-3 bg-surface w-4/6" />
      </div>
      <div className="flex gap-2">
        {[1, 2, 3].map((i) => <div key={i} className="h-5 w-16 bg-surface" />)}
      </div>
    </div>
  );
}

const FILTERS = ["All", "fullstack", "frontend", "backend", "devops"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const { projects, loading, error } = useProjects();
  const [headerRef, headerVisible] = useScrollAnimation();

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding max-w-6xl mx-auto px-6">
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, x: -30 }}
        animate={headerVisible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 mb-6"
      >
        <p className="section-label">02. Projects</p>
        <div className="flex-1 h-px bg-gradient-to-r from-cyan/40 to-transparent max-w-xs" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-10"
      >
        <h2 className="heading-lg text-text-primary mb-4">
          Things I've <span className="text-gradient">Built</span>
        </h2>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mt-6">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`font-mono text-xs px-4 py-2 border transition-all duration-200 capitalize tracking-wider ${
                filter === f
                  ? "border-cyan text-cyan bg-cyan/10"
                  : "border-border text-text-secondary hover:border-cyan/40 hover:text-cyan"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Error State */}
      {error && (
        <div className="border border-amber/30 bg-amber/5 p-6 text-center mb-8">
          <p className="font-mono text-sm text-amber">⚠ Failed to load projects: {error}</p>
          <p className="font-mono text-xs text-text-secondary mt-2">Please check the API connection.</p>
        </div>
      )}

      {/* Projects Grid */}
      <AnimatePresence mode="wait">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {loading
            ? Array(4).fill(0).map((_, i) => <ProjectSkeleton key={i} />)
            : filtered.map((project, i) => (
                <ProjectCard key={project._id} project={project} index={i} />
              ))}
          {!loading && filtered.length === 0 && !error && (
            <div className="col-span-2 text-center py-16 text-text-secondary font-mono">
              <p>No projects found for this category.</p>
            </div>
          )}
        </div>
      </AnimatePresence>

      {/* View More */}
      {!loading && projects.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/chakribontha"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost border border-border hover:border-cyan/40"
          >
            <span>View More on GitHub</span>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      )}
    </section>
  );
}
