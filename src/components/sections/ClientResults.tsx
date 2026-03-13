"use client";

import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const metrics = [
  {
    value: 30,
    suffix: "+",
    label: "hours saved per month",
    sublabel: "Restaurants with automation",
  },
  {
    value: 24,
    suffix: "/7",
    label: "AI receptionist availability",
    sublabel: "Answers calls anytime",
  },
  {
    value: 0,
    suffix: "%",
    label: "order mistakes",
    sublabel: "With POS systems",
  },
];

function AnimatedCounter({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, inView]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

function MetricCard({
  metric,
  index,
}: {
  metric: (typeof metrics)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="glass rounded-2xl p-8 text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{
        scale: 1.02,
        borderColor: "rgba(59, 130, 246, 0.3)",
      }}
    >
      <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">
        <AnimatedCounter
          value={metric.value}
          suffix={metric.suffix}
          inView={isInView}
        />
      </p>
      <p className="text-slate-300 font-medium">{metric.label}</p>
      <p className="text-slate-500 text-sm mt-1">{metric.sublabel}</p>
    </motion.div>
  );
}

export function ClientResults() {
  return (
    <section id="results" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Client <span className="gradient-text">Results</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Real impact from automation and AI systems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {metrics.map((metric, i) => (
            <MetricCard key={metric.label} metric={metric} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
