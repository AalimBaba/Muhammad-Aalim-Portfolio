"use client";

import { MapPin, Mail, Phone, ExternalLink, Award, Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const Github = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>;
const Linkedin = (props: any) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>;

export function ProfileSidebar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="w-full lg:w-[380px] bg-card/50 backdrop-blur-md border-r border-border p-8 lg:p-10 flex flex-col lg:sticky lg:top-0 lg:h-screen z-50 transition-colors">
      <div className="flex justify-between items-center mb-8">
        <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold tracking-wide border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
          Available for Hire
        </div>
        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <div className="mb-8">
        <h1 className="font-serif text-4xl lg:text-5xl font-bold tracking-tight mb-2 text-foreground">
          Muhammad<br/>Aalim Baba
        </h1>
        <h2 className="text-lg font-medium text-primary mb-4">
          AI Agent & Systems Developer<br/>Machine Learning & Game Engineer
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          I build high-performance AI systems, full-stack applications, and specialized games. Passionate about neural networks, computer vision, and solving complex architectural challenges.
        </p>
      </div>

      <div className="flex flex-col gap-3 mb-8">
        <div className="flex items-center text-sm text-muted-foreground">
          <MapPin size={16} className="mr-3 text-foreground/50" />
          Jalandhar, Punjab / Anantnag, J&K
        </div>
        <a href="mailto:aalimbaba07@gmail.com" className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
          <Mail size={16} className="mr-3 text-foreground/50" />
          aalimbaba07@gmail.com
        </a>
        <div className="flex items-center text-sm text-muted-foreground">
          <Phone size={16} className="mr-3 text-foreground/50" />
          +91-9596196610
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-auto">
        <a 
          href="https://github.com/AalimBaba" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-foreground text-background font-medium hover:opacity-90 transition-opacity"
        >
          <Github size={18} />
          GitHub Profile
        </a>
        <a 
          href="https://www.linkedin.com/in/aalimbaba-/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg border border-border bg-card hover:bg-muted font-medium transition-colors"
        >
          <Linkedin size={18} />
          LinkedIn
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-border/50">
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-foreground">250+</span>
          <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">LeetCode</span>
        </div>
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-foreground">20+</span>
          <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Projects</span>
        </div>
      </div>
    </aside>
  );
}
