/**
 * Experience Section — work history timeline + skills proficiency.
 */
import { motion } from "framer-motion";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const EXPERIENCE = [
  {
    company: "Accenture",
    role: "Associate Software Engineer",
    period: "Jan 2025 – Present",
    location: "Hyderabad",
    description: [
      "Built and optimized scalable web applications in Agile/Scrum environment",
      "Developed high-performance REST APIs using Node.js/Express, reducing response time by 28% via query optimization and caching",
      "Implemented reusable React.js UI components, enhancing dashboard rendering speed by 20%",
      "Collaborated cross-functionally with designers, backend teams, and QA",
    ],
    tech: ["React.js", "Node.js", "Express.js", "TypeScript", "PostgreSQL", "MongoDB", "Docker"],
    color: "#00D9FF",
  },
  {
    company: "Tech Mahindra",
    role: "Associate Analyst",
    period: "May 2024 – Dec 2024",
    location: "Hyderabad",
    description: [
      "Designed and developed responsive full-stack web modules using React.js, Node.js, and SQL",
      "Engineered vendor-management admin panels with multi-role authentication — reduced manual dependency by 40%",
      "Optimized PostgreSQL/MongoDB with indexing strategies, reducing maintenance costs by 30%",
      "Integrated backend services, API layers, and scalable UI components",
    ],
    tech: ["React.js", "Angular", "Node.js", "PostgreSQL", "Material-UI", "JWT"],
    color: "#FF6B35",
  },
];

const ACHIEVEMENTS = [
  { icon: "🏆", title: "Global Rank 320", subtitle: "TCS CodeVita Round 2", note: "Out of 537,000+ participants" },
  { icon: "💡", title: "1000+ DSA Solved", subtitle: "LeetCode & Codeforces", note: "Consistent problem-solver" },
  { icon: "🎓", title: "MCA — 8.2 CGPA", subtitle: "Lovely Professional University", note: "Master of Computer Applications" },
  { icon: "📜", title: "GitHub Copilot", subtitle: "Fundamentals Certified", note: "Anthropic AI tooling proficiency" },
];

function ExperienceItem({ exp, index }) {
  const [ref, visible] = useScrollAnimation({ threshold: 0.15 });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex items-start gap-8 ${isEven ? "flex-row" : "flex-row-reverse"}`}
    >
      {/* Content */}
      <div className="flex-1 card p-7 group">
        {/* Company + Period */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="font-display font-700 text-xl text-text-primary mb-1 group-hover:text-cyan transition-colors duration-200">
              {exp.role}
            </h3>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-medium" style={{ color: exp.color }}>
                {exp.company}
              </span>
              <span className="text-text-dim">·</span>
              <span className="font-mono text-xs text-text-secondary">{exp.location}</span>
            </div>
          </div>
          <span className="font-mono text-xs text-text-dim border border-border px-3 py-1 whitespace-nowrap">
            {exp.period}
          </span>
        </div>

        {/* Bullets */}
        <ul className="space-y-2 mb-5">
          {exp.description.map((point, i) => (
            <li key={i} className="flex gap-2 text-text-secondary text-sm font-body leading-relaxed">
              <span className="text-cyan mt-1 shrink-0 text-xs">▹</span>
              {point}
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <span key={t} className="tech-badge">{t}</span>
          ))}
        </div>
      </div>

      {/* Timeline Node (hidden on mobile) */}
      <div className="hidden md:flex flex-col items-center shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={visible ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="w-4 h-4 border-2 border-cyan bg-void rounded-full relative z-10"
          style={{ borderColor: exp.color }}
        />
      </div>

      {/* Spacer for opposite side */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}

export default function Experience() {
  const [headerRef, headerVisible] = useScrollAnimation();

  return (
    <section id="experience" className="section-padding max-w-6xl mx-auto px-6">
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, x: -30 }}
        animate={headerVisible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 mb-16"
      >
        <p className="section-label">03. Experience</p>
        <div className="flex-1 h-px bg-gradient-to-r from-cyan/40 to-transparent max-w-xs" />
      </motion.div>

      <h2 className="heading-lg text-text-primary mb-14">
        Where I've <span className="text-gradient">Worked</span>
      </h2>

      {/* Timeline */}
      <div className="relative">
        {/* Center line (desktop) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />

        <div className="space-y-10">
          {EXPERIENCE.map((exp, i) => (
            <ExperienceItem key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="mt-20">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs text-cyan tracking-widest uppercase mb-8 flex items-center gap-3"
        >
          <span className="w-6 h-px bg-cyan" /> Achievements &amp; Certifications
        </motion.h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACHIEVEMENTS.map(({ icon, title, subtitle, note }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card p-5 text-center group"
            >
              <div className="text-3xl mb-3">{icon}</div>
              <div className="font-display font-700 text-text-primary mb-1 group-hover:text-cyan transition-colors duration-200">
                {title}
              </div>
              <div className="font-mono text-xs text-cyan mb-1">{subtitle}</div>
              <div className="font-body text-xs text-text-secondary">{note}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
