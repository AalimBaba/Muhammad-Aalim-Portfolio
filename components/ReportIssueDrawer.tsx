"use client";

import { useState } from "react";
import { Bug, X, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export function ReportIssueDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", severity: "low", description: "" });

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#3b82f6", "#10b981", "#ffffff"]
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#3b82f6", "#10b981", "#ffffff"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/report-issue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        triggerConfetti();
        setFormData({ name: "", email: "", severity: "low", description: "" });
        setTimeout(() => {
          setIsOpen(false);
          setStatus("idle");
        }, 3000);
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-1/2 -right-12 hover:-right-2 transition-all duration-300 -translate-y-1/2 bg-destructive/10 hover:bg-destructive/20 text-destructive border border-destructive/20 rounded-l-lg py-3 px-3 flex items-center gap-2 z-40"
        style={{ writingMode: 'vertical-rl' }}
        aria-label="Report an issue"
      >
        <span className="text-sm font-semibold tracking-wider flex items-center gap-2">
          REPORT ISSUE <Bug size={16} className="-rotate-90" />
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-card border-l border-border shadow-2xl z-50 flex flex-col"
            >
              <div className="p-6 border-b border-border flex justify-between items-center">
                <div className="flex items-center gap-2 text-destructive">
                  <AlertCircle size={20} />
                  <h2 className="font-bold text-lg">Report an Issue</h2>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 flex-1 overflow-y-auto">
                {status === "success" ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                      <Bug size={32} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">Issue Reported!</h3>
                      <p className="text-muted-foreground text-sm">Thanks for squashing bugs. We'll look into it right away.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                      <input 
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-foreground"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                      <input 
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-foreground"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="severity" className="text-sm font-medium text-foreground">Severity</label>
                      <select 
                        id="severity"
                        value={formData.severity}
                        onChange={(e) => setFormData(prev => ({...prev, severity: e.target.value}))}
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-foreground appearance-none"
                      >
                        <option value="low">Low (UI Glitch, Typo)</option>
                        <option value="medium">Medium (Broken Link, Feature Bug)</option>
                        <option value="high">High (Crash, Data Loss)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="description" className="text-sm font-medium text-foreground">Description</label>
                      <textarea 
                        id="description"
                        required
                        rows={4}
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({...prev, description: e.target.value}))}
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary resize-none text-foreground"
                        placeholder="Please describe the issue in detail..."
                      />
                    </div>
                    {status === "error" && (
                      <p className="text-destructive text-sm font-medium">Failed to submit report. Please try again.</p>
                    )}
                    <div className="pt-4">
                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-2.5 bg-destructive hover:bg-destructive/90 text-destructive-foreground font-semibold rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            Submitting...
                          </>
                        ) : "Submit Report"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
