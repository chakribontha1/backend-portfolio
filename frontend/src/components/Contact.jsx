/**
 * Contact Section — form that POSTs to /api/contact via fetch.
 * No CORS issues — CloudFront routes /api/* to EC2 backend.
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { submitContactForm } from "../utils/api";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

const CONTACT_INFO = [
  {
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "chakribontha9@gmail.com",
    href: "mailto:chakribontha9@gmail.com",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Location",
    value: "Hyderabad, India",
    href: null,
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Phone",
    value: "+91-8106436244",
    href: "tel:+918106436244",
  },
];

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [headerRef, headerVisible] = useScrollAnimation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Valid email required";
    if (!form.subject.trim()) errs.subject = "Subject is required";
    if (!form.message.trim() || form.message.length < 10) errs.message = "Message must be at least 10 characters";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      await submitContactForm(form);
      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Failed to send message. Please try again.");
      if (err.errors) {
        const mapped = {};
        err.errors.forEach(({ field, message }) => { mapped[field] = message; });
        setFieldErrors(mapped);
      }
    }
  };

  return (
    <section id="contact" className="section-padding max-w-6xl mx-auto px-6">
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, x: -30 }}
        animate={headerVisible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 mb-16"
      >
        <p className="section-label">04. Contact</p>
        <div className="flex-1 h-px bg-gradient-to-r from-cyan/40 to-transparent max-w-xs" />
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* Left — Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="heading-lg text-text-primary mb-4">
            Let's Build Something <span className="text-gradient">Together</span>
          </h2>
          <p className="text-text-secondary font-body leading-relaxed mb-10">
            I'm currently open to full-time opportunities, contract work, and interesting collaborations.
            Whether you have a project in mind or just want to connect — my inbox is always open.
          </p>

          {/* Contact Info */}
          <div className="space-y-5 mb-10">
            {CONTACT_INFO.map(({ icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-10 h-10 border border-border flex items-center justify-center text-cyan shrink-0">
                  {icon}
                </div>
                <div>
                  <div className="font-mono text-xs text-text-dim uppercase tracking-wider">{label}</div>
                  {href ? (
                    <a href={href} className="text-text-primary hover:text-cyan transition-colors duration-200 font-body">
                      {value}
                    </a>
                  ) : (
                    <span className="text-text-primary font-body">{value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div>
            <p className="font-mono text-xs text-text-dim uppercase tracking-widest mb-4">Connect</p>
            <div className="flex gap-3">
              {[
                { label: "GitHub", href: "https://github.com/chakribontha", abbr: "GH" },
                { label: "LinkedIn", href: "https://linkedin.com/in/chakribontha", abbr: "LI" },
                { label: "LeetCode", href: "https://leetcode.com/chakribontha", abbr: "LC" },
                { label: "Codeforces", href: "https://codeforces.com/profile/chakribontha", abbr: "CF" },
              ].map(({ label, href, abbr }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 border border-border flex items-center justify-center font-mono text-xs text-text-secondary hover:text-cyan hover:border-cyan transition-all duration-200"
                >
                  {abbr}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="border border-cyan/30 bg-cyan/5 p-10 text-center h-full flex flex-col items-center justify-center"
            >
              <div className="text-4xl mb-4">✅</div>
              <h3 className="font-display font-700 text-xl text-cyan mb-2">Message Sent!</h3>
              <p className="text-text-secondary font-body">
                Thanks for reaching out. I'll get back to you within 24 hours.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="btn-ghost mt-6 border border-border hover:border-cyan/40"
              >
                Send Another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-5">
                {["name", "email"].map((field) => (
                  <div key={field}>
                    <label htmlFor={field} className="font-mono text-xs text-text-secondary uppercase tracking-wider block mb-2">
                      {field} <span className="text-cyan">*</span>
                    </label>
                    <input
                      id={field}
                      type={field === "email" ? "email" : "text"}
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      placeholder={field === "name" ? "Bontha Chakri" : "chakri@example.com"}
                      className={`form-input ${fieldErrors[field] ? "border-amber/60" : ""}`}
                      aria-invalid={!!fieldErrors[field]}
                      aria-describedby={fieldErrors[field] ? `${field}-error` : undefined}
                    />
                    {fieldErrors[field] && (
                      <p id={`${field}-error`} className="mt-1 font-mono text-xs text-amber">{fieldErrors[field]}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="font-mono text-xs text-text-secondary uppercase tracking-wider block mb-2">
                  Subject <span className="text-cyan">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Full-time opportunity / Project collaboration"
                  className={`form-input ${fieldErrors.subject ? "border-amber/60" : ""}`}
                />
                {fieldErrors.subject && <p className="mt-1 font-mono text-xs text-amber">{fieldErrors.subject}</p>}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="font-mono text-xs text-text-secondary uppercase tracking-wider block mb-2">
                  Message <span className="text-cyan">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell me about your project, team, or opportunity..."
                  className={`form-input resize-none ${fieldErrors.message ? "border-amber/60" : ""}`}
                />
                {fieldErrors.message && <p className="mt-1 font-mono text-xs text-amber">{fieldErrors.message}</p>}
              </div>

              {/* Error Banner */}
              {status === "error" && (
                <div className="border border-amber/30 bg-amber/5 p-3 font-mono text-sm text-amber">
                  ⚠ {errorMsg}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary w-full justify-center py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
