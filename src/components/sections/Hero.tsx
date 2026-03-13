"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ParticleBackground } from "@/components/three/ParticleBackground";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      <ParticleBackground />

      <div className="absolute inset-0 bg-gradient-to-b from-[#050816] via-transparent to-[#050816] z-10 pointer-events-none" />

      <motion.div
        className="relative z-20 text-center max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.p
          className="text-blue-400 text-sm md:text-base font-mono mb-4 tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          AI Automation Builder | SaaS Developer | POS Systems
        </motion.p>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-white">Ahmed </span>
          <span className="gradient-text">Azimi</span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          &ldquo;I build AI tools and automation systems that help businesses run
          themselves.&rdquo;
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-4 justify-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Button href="#products" variant="primary" size="lg">
            View My Products
          </Button>
          <Button href="#services" variant="secondary" size="lg">
            Work With Me
          </Button>
          <Button
            href="https://calendly.com"
            variant="outline"
            size="lg"
            className="border-orange-500/50 text-orange-400 hover:border-orange-500 hover:bg-orange-500/10"
          >
            Book a Call
          </Button>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-8 md:gap-16 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          {[
            { value: "10+", label: "AI Systems Built" },
            { value: "Restaurant", label: "Automation Specialist" },
            { value: "SaaS", label: "Products in Development" },
          ].map((metric, i) => (
            <motion.div
              key={metric.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + i * 0.1 }}
            >
              <p className="text-2xl md:text-3xl font-bold gradient-text">
                {metric.value}
              </p>
              <p className="text-sm text-slate-500">{metric.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
