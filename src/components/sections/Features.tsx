"use client";

import { motion } from "framer-motion";
import { Shield, Zap, BarChart3, Globe, Users, Headphones } from "lucide-react";

const FEATURES = [
  {
    title: "Bank-Grade Security",
    description: "Your data is encrypted with the same standards used by top financial institutions.",
    icon: Shield,
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    title: "Instant Transfers",
    description: "Move money across borders in seconds with our optimized routing engine.",
    icon: Zap,
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    title: "Advanced Analytics",
    description: "Gain deep insights into your business performance with real-time dashboards.",
    icon: BarChart3,
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    title: "Global Compliance",
    description: "Stay compliant in over 150 countries with automated tax and regulatory updates.",
    icon: Globe,
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    title: "Team Collaboration",
    description: "Invite your entire team and manage permissions with granular access controls.",
    icon: Users,
    color: "bg-rose-500/10 text-rose-500",
  },
  {
    title: "24/7 Priority Support",
    description: "Our dedicated support team is always here to help you solve any technical challenges.",
    icon: Headphones,
    color: "bg-indigo-500/10 text-indigo-500",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-base font-bold text-primary uppercase tracking-wider mb-4">Features</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Everything you need to scale globally</h3>
          <p className="text-lg text-foreground/60">
            Powerful tools designed to simplify your financial operations and accelerate your growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl border border-border bg-card/50 hover:bg-card hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold mb-4">{feature.title}</h4>
              <p className="text-foreground/60 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
