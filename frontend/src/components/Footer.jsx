/**
 * Footer — minimal, with links and copyright.
 */
import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-xs text-text-dim text-center sm:text-left"
        >
          <span className="text-cyan">BC</span> &copy; {year} Bontha Chakri. Deployed on{" "}
          <span className="text-amber">AWS</span>.
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 font-mono text-xs text-text-dim"
        >
          <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
          Available for opportunities
        </motion.div>
      </div>
    </footer>
  );
}
