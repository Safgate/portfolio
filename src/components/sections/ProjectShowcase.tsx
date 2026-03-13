"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Restaurant POS",
    description: "Full-featured POS with analytics and loyalty",
    tech: ["Next.js", "Node.js", "PostgreSQL"],
    image: "/api/placeholder/400/250",
  },
  {
    id: 2,
    title: "AI Receptionist",
    description: "Voice AI for restaurant reservations",
    tech: ["OpenAI", "Twilio", "n8n"],
    image: "/api/placeholder/400/250",
  },
  {
    id: 3,
    title: "Workflow Automation",
    description: "Business process automation platform",
    tech: ["n8n", "Python", "REST APIs"],
    image: "/api/placeholder/400/250",
  },
  {
    id: 4,
    title: "SaaS Dashboard",
    description: "Analytics and management dashboard",
    tech: ["React", "TypeScript", "Supabase"],
    image: "/api/placeholder/400/250",
  },
];

export function ProjectShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 0.5], [0, -200]);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24 overflow-hidden">
      <motion.div
        className="text-center mb-16 px-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Interactive <span className="gradient-text">Projects</span>
        </h2>
        <p className="text-slate-400 text-lg">
          Parallax scrolling showcase with hover animations
        </p>
      </motion.div>

      <div ref={containerRef} className="relative">
        <motion.div
          className="flex gap-6 px-6 pb-8 overflow-x-auto scrollbar-hide"
          style={{ x }}
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="flex-shrink-0 w-[350px]"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard>
                <div
                  className="cursor-hover"
                  onClick={() =>
                    setSelectedProject(
                      selectedProject === project.id ? null : project.id
                    )
                  }
                >
                  <div className="aspect-video rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 mb-4 flex items-center justify-center">
                    <span className="text-6xl opacity-50">📱</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 text-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
          <motion.div
            className="glass max-w-lg w-full p-8 rounded-2xl"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const project = projects.find((p) => p.id === selectedProject);
              if (!project) return null;
              return (
                <>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-lg bg-blue-500/20 text-blue-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#"
                    className="text-orange-500 hover:text-orange-400 font-medium"
                  >
                    View Demo →
                  </a>
                </>
              );
            })()}
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
