"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

const products = [
  {
    id: 1,
    title: "Restaurant POS System",
    description:
      "A modern POS system designed for restaurants with order management, kitchen printing, customer tracking, and analytics.",
    features: [
      "Fast order interface",
      "Thermal printer integration",
      "Customer loyalty tracking",
      "Analytics dashboard",
      "Cloud or local deployment",
    ],
    cta: "View Demo",
    ctaLink: "#live-demo",
    gradient: "from-blue-500/20 to-cyan-500/20",
    icon: "🍽️",
  },
  {
    id: 2,
    title: "AI Restaurant Receptionist",
    description:
      "An AI voice assistant that answers restaurant calls and WhatsApp messages automatically.",
    features: [
      "Answers customer calls",
      "Takes reservations",
      "Handles WhatsApp messages",
      "Integrates with automation workflows",
    ],
    tech: ["AI voice models", "Automation workflows"],
    cta: "See How It Works",
    ctaLink: "#",
    gradient: "from-purple-500/20 to-pink-500/20",
    icon: "🤖",
  },
  {
    id: 3,
    title: "AI Automation Systems",
    description:
      "Automation tools that replace manual work inside small businesses.",
    features: [
      "Automated booking",
      "Automated customer responses",
      "Business workflows",
      "CRM automation",
    ],
    cta: "Explore Automations",
    ctaLink: "#",
    gradient: "from-orange-500/20 to-amber-500/20",
    icon: "⚡",
  },
];

const saasIdeas = [
  "AI Content Automation",
  "AI Social Media Tools",
  "AI Business Assistants",
  "AI Workflow Builders",
];

export function FeaturedProducts() {
  return (
    <section id="products" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Featured <span className="gradient-text">Products</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Startup-style solutions built for real businesses
          </p>
        </motion.div>

        <div className="space-y-16">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <GlassCard>
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  <div
                    className={`flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center text-4xl`}
                  >
                    {product.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      {product.title}
                    </h3>
                    <p className="text-slate-400 mb-6">{product.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {product.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-3 py-1 rounded-lg bg-white/5 text-slate-300 text-sm"
                        >
                          {feature}
                        </span>
                      ))}
                      {product.tech?.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Button href={product.ctaLink} variant="primary" size="sm">
                      {product.cta}
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard>
              <h3 className="text-2xl font-bold text-white mb-2">
                AI SaaS Products
              </h3>
              <p className="text-slate-400 mb-6">
                Future startups in development — AI-powered tools for modern
                businesses
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {saasIdeas.map((idea, i) => (
                  <motion.div
                    key={idea}
                    className="glass rounded-xl p-4 border border-slate-700/50"
                    whileHover={{
                      borderColor: "rgba(59, 130, 246, 0.5)",
                      scale: 1.02,
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="text-blue-400 font-mono text-sm">→</span>{" "}
                    <span className="text-slate-300">{idea}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
