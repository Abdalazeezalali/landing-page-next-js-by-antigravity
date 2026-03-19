"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    question: "How secure is my data on NexusSaaS?",
    answer: "We use AES-256 encryption for all data at rest and TLS 1.3 for data in transit. Our infrastructure is hosted in SOC2 Type II compliant data centers and we undergo regular third-party security audits.",
  },
  {
    question: "Can I upgrade or downgrade my plan later?",
    answer: "Yes, you can change your plan at any time through your dashboard. Changes to higher tiers take effect immediately, while downgrades apply at the end of your current billing cycle.",
  },
  {
    question: "Do you offer discounts for non-profits?",
    answer: "Absolutely! We support organizations making a positive impact. Reach out to our sales team with your non-profit certification for a 50% discount on any annual plan.",
  },
  {
    question: "What kind of support do you provide?",
    answer: "All users get access to our community forums and knowledge base. Pro and Enterprise users receive priority email and live chat support with guaranteed response times.",
  },
];

function AccordionItem({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) {
  return (
    <div className="border-b border-border/50 overflow-hidden">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left hover:text-primary transition-colors focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-bold pr-8">{question}</span>
        <div className={cn("p-2 rounded-full border border-border bg-card transition-colors", isOpen && "bg-primary border-primary text-primary-foreground")}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <p className="pb-6 text-foreground/60 leading-relaxed text-base italic">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-base font-bold text-primary uppercase tracking-wider mb-4">FAQ</h2>
            <h3 className="text-4xl font-bold mb-6">Frequently asked questions</h3>
            <p className="text-lg text-foreground/60 mb-8">
              Everything you need to know about the product and billing. Can&apos;t find the answer? 
              <a href="mailto:support@nexussaas.com" className="text-primary font-bold ml-1 hover:underline">Chat to our team.</a>
            </p>
          </div>
          <div className="lg:w-2/3 border-t border-border/50">
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={index}
                {...faq}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
