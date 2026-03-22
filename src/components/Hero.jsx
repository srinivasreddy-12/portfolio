import React, { useState } from 'react';
import { Github, Linkedin, Mail, ChevronRight, Database, LineChart } from 'lucide-react';
import { ResumeModal } from './ResumeModal';

export function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section id="home" className="min-h-screen relative flex flex-col justify-center bg-background overflow-hidden selection:bg-primary/30 selection:text-primary pt-20">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-background">
        {/* Glow Orb 1 */}
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary/20 blur-[120px] mix-blend-screen animate-pulse"></div>
        {/* Glow Orb 2 */}
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-accent/10 blur-[150px] mix-blend-screen" style={{ animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik00MCAwaC0xdjQwaDFWMHptMCAzOXYxaC00MHYtMWg0MHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPgo8L3N2Zz4=')] opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
        
        {/* Badge / Intro */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8 fade-in-up" style={{ animationDelay: '0s' }}>
          <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
          <span className="text-sm md:text-base text-foreground font-medium tracking-wide">Available for new opportunities</span>
        </div>

        {/* Main Heading Huge Typography */}
        <h1 className="text-[15vw] sm:text-[12vw] md:text-[9vw] lg:text-[8vw] font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-white/40 leading-[0.9] tracking-tighter mb-4 pb-2 fade-in-up font-outfit uppercase" style={{ animationDelay: '0.2s' }}>
          Reddy<br className="md:hidden" /> Srinivas
        </h1>

        {/* Subtitle / Role */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xl md:text-3xl font-light text-muted-foreground mb-10 fade-in-up" style={{ animationDelay: '0.4s' }}>
          <span className="flex items-center gap-2"><Database className="w-6 h-6 text-primary" /> Data Engineer</span>
          <span className="hidden md:inline text-white/20">•</span>
          <span className="flex items-center gap-2"><LineChart className="w-6 h-6 text-primary" /> Data Analyst</span>
        </div>

        {/* Description */}
        <p className="max-w-2xl text-base md:text-xl text-muted-foreground/80 leading-relaxed mb-12 fade-in-up font-light" style={{ animationDelay: '0.6s' }}>
          Transforming complex datasets into actionable insights and robust engineering solutions. Building the foundation for intelligent business decisions.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto fade-in-up" style={{ animationDelay: '0.8s' }}>
          <button 
            onClick={() => setIsResumeOpen(true)}
            className="group relative px-8 py-4 w-full sm:w-auto overflow-hidden rounded-full bg-primary text-black font-bold uppercase tracking-widest text-sm hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(200,180,255,0.3)] hover:shadow-[0_0_60px_rgba(200,180,255,0.5)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              View Resume <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          
          <a 
            href="#projects"
            className="group px-8 py-4 w-full sm:w-auto rounded-full bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 hover:border-white/20 backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2"
          >
            Explore Work
          </a>
        </div>

        {/* Social Links floating glass dock */}
        <div className="mt-20 md:mt-32 inline-flex items-center gap-6 px-8 py-4 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl fade-in-up" style={{ animationDelay: '1s' }}>
          <a href="https://github.com/srinivasreddy-12" target="_blank" className="text-white/60 hover:text-white hover:-translate-y-1 transition-all"><Github className="w-6 h-6" /></a>
          <a href="https://www.linkedin.com/in/srinivas-reddy-97507a29a/" target="_blank" className="text-white/60 hover:text-primary hover:-translate-y-1 transition-all"><Linkedin className="w-6 h-6" /></a>
          <a href="mailto:srinivasreddy@example.com" className="text-white/60 hover:text-primary hover:-translate-y-1 transition-all"><Mail className="w-6 h-6" /></a>
        </div>
        
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
}
