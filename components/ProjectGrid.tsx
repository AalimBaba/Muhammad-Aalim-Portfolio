"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

const Github = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>;

type Project = {
  title: string;
  repo: string;
  description: string;
  tags: string[];
};

const projects: Project[] = [
  {
    title: "GlassWall AI",
    repo: "https://github.com/AalimBaba/GlassWall-AI",
    description: "Zero-trust optical security system preventing physical data leaks via camera feeds. Real-Time Optical Data Loss Prevention.",
    tags: ["Computer Vision", "Security", "Python"],
  },
  {
    title: "Image-Based Household Wealth Estimation",
    repo: "https://github.com/AalimBaba/Image-Based-Household-Wealth-Estimation",
    description: "Deep learning model estimating socioeconomic indicators from satellite & aerial imagery.",
    tags: ["Deep Learning", "CNNs", "PyTorch"],
  },
  {
    title: "Land Usage Monitoring Tool",
    repo: "https://github.com/AalimBaba/Land-Usage-Monitoring-Tool",
    description: "U-Net architecture segmenting satellite images for environmental and urban land-use tracking.",
    tags: ["U-Net", "Semantic Segmentation", "CV"],
  },
  {
    title: "Reality Leaks",
    repo: "https://github.com/AalimBaba/Reality-Leaks",
    description: "Advanced security audit and real-time vulnerability tracking platform.",
    tags: ["Cybersecurity", "Audit", "Full Stack"],
  },
  {
    title: "Zero Patient",
    repo: "https://github.com/AalimBaba/Zero-Patient",
    description: "Epidemiological tracking and outbreak simulation software using Graph Neural Networks.",
    tags: ["GNN", "Simulation", "Healthcare"],
  },
  {
    title: "Language Exchange AI",
    repo: "https://github.com/AalimBaba/Language-Exchange-AI",
    description: "Real-time multi-agent conversational partner for active language acquisition.",
    tags: ["NLP", "Agents", "LLMs"],
  },
  {
    title: "Recursion // Echo",
    repo: "https://github.com/AalimBaba/recursion-echo",
    description: "Narrative puzzle game featuring time-loop mechanics and state recursion.",
    tags: ["Game Dev", "C#", "Unity"],
  },
  {
    title: "Pixel Flap Rush",
    repo: "https://github.com/AalimBaba/Pixel-Flap-Rush",
    description: "High-framerate mobile arcade game with custom physics calculations and particle effects.",
    tags: ["Mobile", "Physics", "C++"],
  },
  {
    title: "Guess The Flag Name",
    repo: "https://github.com/AalimBaba/guess-the-flag-name",
    description: "Interactive geography trivia application with dynamic asset preloading.",
    tags: ["Next.js", "React", "Tailwind"],
  },
  {
    title: "Pulsar",
    repo: "https://github.com/AalimBaba/Pulsar",
    description: "High-speed real-time signal processing and visualization tool.",
    tags: ["Signal Processing", "Visualization", "C++"],
  },
  {
    title: "Tower Of Hanoi Visualizer",
    repo: "https://github.com/AalimBaba/Tower-Of-Hanoi",
    description: "Algorithmic visualizer showcasing recursive state transitions and step execution.",
    tags: ["Algorithms", "Visualization", "React"],
  }
];

// Note: Avoid combining Tailwind 'transition-*' on the same element that Framer Motion animates.
export function ProjectGrid() {
  return (
    <section className="py-12" id="projects">
      <div className="flex items-center gap-3 mb-8">
        <h2 className="text-3xl font-serif font-bold text-foreground">Featured Projects</h2>
        <div className="h-[1px] flex-1 bg-border/60 ml-4"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
            className="group relative bg-card border border-border/60 rounded-xl p-6 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md"
            // Use inline style for perspective so children can have 3D transforms
            style={{ perspective: 1000 }}
          >
            {/* Background glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                  <Github size={22} />
                </div>
                <a 
                  href={project.repo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors p-2"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <ExternalLink size={20} />
                </a>
              </div>
              
              <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {project.description}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
              {project.tags.map(tag => (
                <span 
                  key={tag} 
                  className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium border border-border/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
