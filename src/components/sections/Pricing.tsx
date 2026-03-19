"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const TIER_DATA = [
  {
    name: "Starter",
    price: { monthly: 0, yearly: 0 },
    description: "Perfect for testing ideas and small personal projects.",
    features: [
      "Up to 1,000 transactions/mo",
      "Basic analytics dashboard",
      "Email support",
      "Standard security",
    ],
    cta: "Start for free",
    popular: false,
  },
  {
    name: "Pro",
    price: { monthly: 49, yearly: 39 },
    description: "Ideal for growing businesses and professional teams.",
    features: [
      "Unlimited transactions",
      "Real-time advanced analytics",
      "Priority 24/7 support",
      "Custom themes and branding",
      "API access",
    ],
    cta: "Start 14-day trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: { monthly: 199, yearly: 159 },
    description: "Dedicated infrastructure and support for global companies.",
    features: [
      "Everything in Pro",
      "Dedicated account manager",
      "SLA guarantees",
      "Custom compliance reporting",
      "On-premise deployment",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 md:py-32 bg-foreground/[0.02]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-bold text-primary uppercase tracking-wider mb-4">Pricing</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8">Choose the plan that fits your growth</h3>
          
          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={cn("text-sm font-medium", !isYearly ? "text-foreground" : "text-foreground/40")}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-14 h-7 bg-foreground/10 rounded-full px-1 transition-colors hover:bg-foreground/20"
            >
              <motion.div
                animate={{ x: isYearly ? 28 : 0 }}
                className="w-5 h-5 bg-primary rounded-full shadow-sm"
              />
            </button>
            <span className={cn("text-sm font-medium", isYearly ? "text-foreground" : "text-foreground/40")}>
              Yearly <span className="text-emerald-500 font-bold ml-1 text-xs px-2 py-0.5 bg-emerald-500/10 rounded-full">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TIER_DATA.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={cn(
                "relative p-8 rounded-3xl border transition-all duration-300",
                tier.popular 
                  ? "bg-card border-primary shadow-2xl shadow-primary/10 -translate-y-2 ring-1 ring-primary/20" 
                  : "bg-card/50 border-border hover:border-foreground/20"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                  <Zap className="w-3 h-3 fill-current" /> MOST POPULAR
                </div>
              )}

              <div className="mb-8">
                <h4 className="text-xl font-extrabold mb-2">{tier.name}</h4>
                <p className="text-sm text-foreground/50 leading-relaxed mb-6">{tier.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">${isYearly ? tier.price.yearly : tier.price.monthly}</span>
                  <span className="text-foreground/40 font-medium">/month</span>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                {tier.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm font-medium">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="text-foreground/70">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "w-full py-4 rounded-xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98]",
                tier.popular 
                  ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20" 
                  : "bg-foreground/5 text-foreground hover:bg-foreground/10"
              )}>
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
