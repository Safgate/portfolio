"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const links = [
  { label: "Email", href: "mailto:hello@ahmedazimi.com", icon: "✉️" },
  { label: "GitHub", href: "https://github.com/Safgate", icon: "💻" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "🔗" },
];

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Let&apos;s build something <span className="gradient-text">powerful</span> together
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Ready to automate your business? Get in touch.
          </p>
        </motion.div>

        <motion.div
          className="glass rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-wrap gap-6 justify-center mb-12">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-hover flex items-center gap-2 px-6 py-3 rounded-xl glass hover:border-blue-500/50 transition-colors"
              >
                <span>{link.icon}</span>
                <span className="text-slate-300">{link.label}</span>
              </a>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-slate-400 text-sm mb-2">Name</label>
              <input
                type="text"
                value={formState.name}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, name: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-slate-700/50 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-2">Email</label>
              <input
                type="email"
                value={formState.email}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, email: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-slate-700/50 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-2">Message</label>
              <textarea
                value={formState.message}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, message: e.target.value }))
                }
                rows={5}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-slate-700/50 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                placeholder="Tell me about your project..."
                required
              />
            </div>
            <div className="text-center">
              <Button type="submit" variant="primary" size="lg">
                Start a Project
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
