"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certificates = [
  {
    title: "ChatGPT-4 Prompt Engineering, Generative AI & LLM",
    issuer: "Infosys",
  },
  {
    title: "Build Generative AI Apps and Solutions with No-Code Tools",
    issuer: "Infosys",
  },
  {
    title: "Computational Theory Language Principle & Finite Automata",
    issuer: "Infosys",
  },
  {
    title: "Introduction to Cloud Computing",
    issuer: "Coursera",
  },
  {
    title: "Introduction to Hardware and Operating Systems",
    issuer: "Coursera",
  },
  {
    title: "STEARS School 3-Week Workshop Certificate",
    issuer: "STEARS",
  },
  {
    title: "Computer Networking & Security Fundamentals",
    issuer: "LPU CPE",
  }
];

export function CertificatesGrid() {
  return (
    <section className="py-12" id="certificates">
      <div className="flex items-center gap-3 mb-8">
        <h2 className="text-3xl font-serif font-bold text-foreground">Certifications & Achievements</h2>
        <div className="h-[1px] flex-1 bg-border/60 ml-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certificates.map((cert, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="group flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-card hover:bg-muted/50 transition-colors"
          >
            <div className="mt-1 p-2 rounded-full bg-primary/10 text-primary">
              <Award size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground leading-tight mb-1">{cert.title}</h3>
              <p className="text-sm text-muted-foreground">{cert.issuer}</p>
            </div>
            <a 
              href={`https://github.com/AalimBaba`} // Fallback verification link
              target="_blank" 
              rel="noopener noreferrer"
              className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-muted-foreground hover:text-primary"
              aria-label={`Verify ${cert.title}`}
            >
              <ExternalLink size={16} />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
