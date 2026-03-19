import Link from "next/link";
import { Github, Twitter, Linkedin, Zap, Mail, ArrowRight } from "lucide-react";

const FOOTER_LINKS = {
  Product: ["Features", "Pricing", "Integrations", "Enterprise", "Solutions"],
  Company: ["About Us", "Careers", "Customers", "Newsroom", "Contact"],
  Resources: ["Documentation", "Help Center", "Community", "Developers", "Events"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"],
};

export function Footer() {
  return (
    <footer className="bg-foreground/[0.02] border-t border-border/50 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-20">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tight">NexusSaaS</span>
            </Link>
            <p className="text-foreground/50 mb-8 max-w-sm leading-relaxed">
              Empowering the next generation of fintech innovators with 
              secure, scalable, and intuitive financial infrastructure.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="p-2 rounded-lg bg-card border border-border hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 rounded-lg bg-card border border-border hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 rounded-lg bg-card border border-border hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className="lg:col-span-1">
              <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-foreground/80">{title}</h5>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-foreground/50 hover:text-primary text-sm transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border/50 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-foreground/40 text-sm">
            © {new Date().getFullYear()} NexusSaaS Inc. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2 text-sm text-foreground/40">
            <Mail className="w-4 h-4" />
            <span>Join 10k+ people on our weekly newsletter</span>
            <div className="flex ml-4 group">
                <input 
                    type="email" 
                    placeholder="you@email.com" 
                    className="bg-card border border-border px-4 py-2 rounded-l-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary w-40"
                />
                <button className="bg-primary text-primary-foreground px-3 py-2 rounded-r-lg hover:opacity-90 transition-opacity">
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
