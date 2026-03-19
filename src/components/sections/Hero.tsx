"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-indigo-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6">
            New update: AI-powered analytics is here
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 max-w-4xl mx-auto leading-[1.1]">
            Scale your <span className="text-gradient">fintech business</span> with confidence
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 mb-10 max-w-2xl mx-auto">
            The all-in-one platform for modern financial systems. Automate workflows, 
            gain deep insights, and grow faster than ever before.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <button className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-2xl shadow-primary/30 hover:scale-105 transition-transform">
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto glass px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-foreground/5 transition-colors">
              <Play className="w-4 h-4 fill-current" /> View Demo
            </button>
          </div>
        </motion.div>

        {/* Product Illustration Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="aspect-[16/9] rounded-2xl border border-border bg-card/50 shadow-2xl p-4 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent mix-blend-overlay" />
            <div className="w-full h-full bg-foreground/5 rounded-lg flex items-center justify-center border border-dashed border-border group-hover:bg-foreground/10 transition-colors">
                <div className="text-center">
                    <Zap className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                    <p className="font-medium text-foreground/40 text-lg">High-Quality Dashboard Preview</p>
                </div>
            </div>
            {/* Decoration */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-indigo-500/20 blur-2xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
