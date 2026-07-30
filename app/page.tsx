import { ProfileSidebar } from "@/components/ProfileSidebar";
import { ProjectGrid } from "@/components/ProjectGrid";
import { VideoShowcase } from "@/components/VideoShowcase";
import { CertificatesGrid } from "@/components/CertificatesGrid";
import { SkillsDashboard } from "@/components/SkillsDashboard";
import { ChatbotWidget } from "@/components/ChatbotWidget";
import { ReportIssueDrawer } from "@/components/ReportIssueDrawer";

export default function Home() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-background relative overflow-x-hidden selection:bg-primary/30 selection:text-primary">
      <ProfileSidebar />
      
      <main className="flex-1 w-full lg:max-w-[calc(100vw-380px)] xl:max-w-6xl mx-auto px-6 lg:px-12 py-10 lg:py-16 space-y-24">
        {/* Intro Section */}
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out fill-mode-both">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight tracking-tight max-w-3xl">
            Designing intelligent <span className="text-primary italic font-medium">systems</span>, solving complex <span className="text-primary italic font-medium">architectures</span>, and building immersive <span className="text-primary italic font-medium">experiences</span>.
          </h1>
        </section>

        <ProjectGrid />
        
        <VideoShowcase />
        
        <SkillsDashboard />
        
        <CertificatesGrid />
      </main>

      {/* Floating Interactive Elements */}
      <ChatbotWidget />
      <ReportIssueDrawer />
    </div>
  );
}
