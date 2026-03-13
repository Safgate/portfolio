"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

const testimonials = [
  {
    quote:
      "The POS system transformed our operations. Orders are faster, mistakes are down, and our staff loves it.",
    author: "Restaurant Owner",
    role: "Fine Dining Establishment",
    avatar: "🍽️",
  },
  {
    quote:
      "The AI receptionist answers calls 24/7. We never miss a reservation anymore. Game changer for our business.",
    author: "Business Owner",
    role: "Hospitality Sector",
    avatar: "🤖",
  },
  {
    quote:
      "Automation saved us 30+ hours per month. The ROI was visible within the first month of implementation.",
    author: "Operations Manager",
    role: "Multi-location Business",
    avatar: "⚡",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            What clients say about working with me
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-2xl flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{t.author}</p>
                    <p className="text-slate-500 text-sm">{t.role}</p>
                  </div>
                </div>
                <p className="text-slate-300 italic">&ldquo;{t.quote}&rdquo;</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
