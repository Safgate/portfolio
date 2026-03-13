"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

const techStack = [
  { name: "JavaScript", icon: "JS" },
  { name: "Python", icon: "Py" },
  { name: "PHP", icon: "PHP" },
  { name: "SQL", icon: "SQL" },
  { name: "n8n", icon: "n8n" },
  { name: "AI APIs", icon: "AI" },
  { name: "Automation", icon: "⚡" },
];

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About</span> Me
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            I focus on building systems that automate work and scale businesses
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard hover={false}>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                I specialize in{" "}
                <span className="text-blue-400 font-medium">AI automation</span>,{" "}
                <span className="text-blue-400 font-medium">business systems</span>
                , <span className="text-blue-400 font-medium">SaaS tools</span>,
                and{" "}
                <span className="text-blue-400 font-medium">
                  restaurant technology
                </span>
                . My mission is to help businesses run more efficiently through
                intelligent automation and modern software solutions.
              </p>
              <p className="text-slate-400">
                From custom POS systems to AI-powered receptionists, I build
                products that save time, reduce costs, and scale with your
                business.
              </p>
            </GlassCard>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-4 justify-center md:justify-start"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {techStack.map((tech, i) => (
              <motion.div
                key={tech.name}
                className="glass rounded-xl px-5 py-3 cursor-hover"
                whileHover={{
                  scale: 1.05,
                  borderColor: "rgba(59, 130, 246, 0.5)",
                  boxShadow: "0 0 30px rgba(59, 130, 246, 0.2)",
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <span className="text-blue-400 font-mono text-sm font-bold mr-2">
                  {tech.icon}
                </span>
                <span className="text-slate-300">{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
