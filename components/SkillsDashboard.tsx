"use client";

import { motion } from "framer-motion";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useTheme } from "./ThemeProvider";
import { useEffect, useState } from "react";

const radarData = [
  { subject: "PyTorch", A: 90, fullMark: 100 },
  { subject: "Next.js", A: 85, fullMark: 100 },
  { subject: "OpenCV", A: 88, fullMark: 100 },
  { subject: "C++", A: 80, fullMark: 100 },
  { subject: "Agentic Frameworks", A: 95, fullMark: 100 },
  { subject: "Python", A: 95, fullMark: 100 },
];

const barData = [
  { name: "LeetCode", val: 250 },
  { name: "Projects", val: 20 },
  { name: "ML Models", val: 10 },
  { name: "Certs", val: 7 },
];

export function SkillsDashboard() {
  const { theme } = useTheme();
  // Avoid hydration mismatch for Recharts colors by waiting for mount
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const gridColor = theme === "dark" ? "#333333" : "#e5e7eb";
  const textColor = theme === "dark" ? "#9ca3af" : "#4b5563";
  const primaryColor = theme === "dark" ? "#3b82f6" : "#2563eb"; // Blue shades for primary

  return (
    <section className="py-12" id="skills">
      <div className="flex items-center gap-3 mb-8">
        <h2 className="text-3xl font-serif font-bold text-foreground">Skills & Analytics Dashboard</h2>
        <div className="h-[1px] flex-1 bg-border/60 ml-4"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Radar Chart for Tech Stack */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border/60 rounded-xl p-6 h-[400px] flex flex-col"
        >
          <h3 className="font-bold text-lg mb-4 text-foreground">Technical Proficiency</h3>
          <div className="flex-1 w-full min-h-0">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke={gridColor} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: textColor, fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Skills" dataKey="A" stroke={primaryColor} fill={primaryColor} fillOpacity={0.4} />
                </RadarChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>

        {/* Bar Chart for Metrics */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-card border border-border/60 rounded-xl p-6 h-[400px] flex flex-col"
        >
          <h3 className="font-bold text-lg mb-4 text-foreground">Live Metrics</h3>
          <div className="flex-1 w-full min-h-0">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="name" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{ fill: theme === 'dark' ? '#262626' : '#f3f4f6' }}
                    contentStyle={{ backgroundColor: theme === 'dark' ? '#171717' : '#ffffff', borderColor: gridColor, borderRadius: '8px' }}
                  />
                  <Bar dataKey="val" fill={primaryColor} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
