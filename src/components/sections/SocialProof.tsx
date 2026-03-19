"use client";

import { motion } from "framer-motion";
import { Chrome, Cpu, Figma, Github, Slack, Twitter } from "lucide-react";

const LOGOS = [
  { name: "Github", icon: Github },
  { name: "Slack", icon: Slack },
  { name: "Figma", icon: Figma },
  { name: "Twitter", icon: Twitter },
  { name: "Chrome", icon: Chrome },
  { name: "Nvidia", icon: Cpu },
];

export function SocialProof() {
  return (
    <section className="py-12 border-y border-border/40 bg-foreground/[0.02]">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm font-semibold text-foreground/40 uppercase tracking-widest mb-10">
          Trusted by the world&apos;s most innovative teams
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {LOGOS.map((Logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2"
            >
              <Logo.icon className="w-8 h-8" />
              <span className="text-xl font-bold tracking-tight">{Logo.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
