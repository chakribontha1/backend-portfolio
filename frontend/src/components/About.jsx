/**
 * About Section — professional summary, photo placeholder, tech stack grid.
 * Uses scroll-triggered animations via Framer Motion + IntersectionObserver.
 */
import { motion } from "framer-motion";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const CORE_SKILLS = [
  { category: "Frontend", skills: ["React.js", "TypeScript", "Tailwind CSS", "Angular"] },
  { category: "Backend", skills: ["Node.js", "Express.js", "REST APIs", "Microservices"] },
  { category: "Database", skills: ["MongoDB", "PostgreSQL", "MySQL", "Query Optimization"] },
  { category: "Cloud/DevOps", skills: ["AWS (EC2, S3)", "Docker", "GitHub CI/CD", "Nginx"] },
  { category: "Languages", skills: ["JavaScript", "Java", "Python", "C++", "SQL"] },
  { category: "Other", skills: ["WebSockets", "JWT/OAuth", "Agile/Scrum", "DSA"] },
];

function SkillCategory({ category, skills, delay }) {
  const [ref, visible] = useScrollAnimation({ threshold: 0.2 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="card p-5"
    >
      <h4 className="font-mono text-xs text-cyan tracking-widest uppercase mb-3 flex items-center gap-2">
        <span className="w-4 h-px bg-cyan" />{category}
      </h4>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="tech-badge">{skill}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function About() {
  const [headerRef, headerVisible] = useScrollAnimation();
  const [textRef, textVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="about" className="section-padding max-w-6xl mx-auto px-6">
      {/* Section Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, x: -30 }}
        animate={headerVisible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 mb-16"
      >
        <p className="section-label">01. About Me</p>
        <div className="flex-1 h-px bg-gradient-to-r from-cyan/40 to-transparent max-w-xs" />
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Text Content */}
        <motion.div
          ref={textRef}
          initial={{ opacity: 0, y: 30 }}
          animate={textVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="heading-lg text-text-primary mb-6">
            Engineering solutions at the{" "}
            <span className="text-gradient-cyan">intersection of code</span>{" "}
            &amp; performance.
          </h2>
          <div className="space-y-4 text-text-secondary font-body leading-relaxed">
            <p>
              I'm a Full-Stack Software Engineer based in Hyderabad with hands-on experience building 
              high-performance, scalable web platforms at{" "}
              <span className="text-text-primary font-medium">Accenture</span> and{" "}
              <span className="text-text-primary font-medium">Tech Mahindra</span>.
            </p>
            <p>
              My work spans the full stack — from crafting responsive React UIs that reduce render times 
              by <span className="text-cyan">20%</span>, to architecting Node.js/Express APIs that cut 
              response times by <span className="text-cyan">28%</span> through strategic caching and 
              query optimization.
            </p>
            <p>
              Beyond professional work, I've sharpened my problem-solving edge by solving{" "}
              <span className="text-amber font-medium">1000+ DSA challenges</span> on LeetCode 
              &amp; Codeforces, and achieved{" "}
              <span className="text-amber font-medium">Global Rank 320</span> in TCS CodeVita 
              out of 537,000+ participants.
            </p>
          </div>

          {/* Quick Facts */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { label: "Location", value: "Hyderabad, India" },
              { label: "Education", value: "MCA — LPU (8.2 CGPA)" },
              { label: "Current Role", value: "ASE @ Accenture" },
              { label: "Available For", value: "Full-time roles" },
            ].map(({ label, value }) => (
              <div key={label} className="flex gap-2 font-mono text-sm">
                <span className="text-cyan/60 shrink-0">▹</span>
                <div>
                  <div className="text-text-dim text-xs uppercase tracking-wider">{label}</div>
                  <div className="text-text-primary">{value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Resume CTA */}
          <div className="mt-8">
            <a href="#contact" className="btn-primary inline-flex">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
              <span>Request Resume</span>
            </a>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div>
          <p className="font-mono text-xs text-text-dim uppercase tracking-widest mb-6">Technical Arsenal</p>
          <div className="grid gap-3">
            {CORE_SKILLS.map(({ category, skills }, i) => (
              <SkillCategory key={category} category={category} skills={skills} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
