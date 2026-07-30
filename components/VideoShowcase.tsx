"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

const videos = [
  {
    title: "Pixel Flap Rush",
    src: "https://raw.githubusercontent.com/AalimBaba/Portfolio/main/assets/videos/pixel-flap-rush.mp4",
    poster: "https://raw.githubusercontent.com/AalimBaba/Portfolio/main/assets/images/pixel-flap-rush-poster.jpg",
    description: "High-framerate mobile arcade game gameplay.",
  },
  {
    title: "Recursion // Echo",
    src: "https://raw.githubusercontent.com/AalimBaba/Portfolio/main/assets/videos/recursion-echo.mp4",
    poster: "https://raw.githubusercontent.com/AalimBaba/Portfolio/main/assets/images/recursion-echo-poster.jpg",
    description: "Time-loop mechanics and state recursion gameplay.",
  },
  {
    title: "GlassWall AI",
    src: "https://raw.githubusercontent.com/AalimBaba/Portfolio/main/assets/videos/glasswall-ai.mp4",
    poster: "https://raw.githubusercontent.com/AalimBaba/Portfolio/main/assets/images/glasswall-ai-poster.jpg",
    description: "UI screen recordings and optical data loss prevention demo.",
  }
];

export function VideoShowcase() {
  return (
    <section className="py-12" id="showcase">
      <div className="flex items-center gap-3 mb-8">
        <h2 className="text-3xl font-serif font-bold text-foreground">Interactive Demos & Gameplay Showcase</h2>
        <div className="h-[1px] flex-1 bg-border/60 ml-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video, idx) => (
          <motion.div
            key={video.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group flex flex-col bg-card border border-border/60 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="relative aspect-video bg-muted flex items-center justify-center overflow-hidden">
              {/* Fallback styling for responsive poster frames so media containers never collapse */}
              <div className="absolute inset-0 bg-muted-foreground/10 animate-pulse -z-10" />
              <video 
                controls 
                autoPlay 
                loop 
                muted 
                playsInline
                poster={video.poster}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback if video fails to load
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center');
                }}
              >
                <source src={video.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity opacity-0">
                <div className="w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-primary shadow-lg">
                  <Play size={24} className="ml-1" />
                </div>
              </div>
            </div>
            <div className="p-4 flex-1">
              <h3 className="font-bold text-lg text-foreground mb-1">{video.title}</h3>
              <p className="text-sm text-muted-foreground">{video.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
