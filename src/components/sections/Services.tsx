"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

const services = [
  {
    title: "AI Automation Development",
    description:
      "Custom automation workflows that replace manual tasks. Integrate AI with your existing tools.",
    benefits: ["n8n & Zapier", "Custom integrations", "API connections"],
  },
  {
    title: "Custom POS Systems",
    description:
      "Tailored point-of-sale solutions for restaurants and retail. Fast, reliable, and scalable.",
    benefits: ["Order management", "Kitchen display", "Analytics"],
  },
  {
    title: "Workflow Automation",
    description:
      "Streamline business processes with automated booking, responses, and CRM workflows.",
    benefits: ["Booking systems", "Customer responses", "Data sync"],
  },
  {
    title: "AI Integrations",
    description:
      "Connect AI models to your business. Voice assistants, chatbots, and intelligent automation.",
    benefits: ["Voice AI", "Chatbots", "Document processing"],
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Services</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            For freelance clients, restaurants, and SaaS buyers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard>
                <h3 className="text-xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-400 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-slate-300">
                      <span className="text-blue-500">✓</span> {b}
                    </li>
                  ))}
                </ul>
                <Button href="#contact" variant="primary" size="sm">
                  Start a Project
                </Button>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
