import React, { useState } from 'react';
import { Eye, Github, Linkedin, Facebook, Instagram, Twitter } from 'lucide-react';
import portraitImg from '../assets/portrait.png';
import { ResumeModal } from './ResumeModal';

export function Hero() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section id="home" className="min-h-screen flex flex-col md:flex-row bg-background overflow-hidden selection:bg-black selection:text-primary">
      {/* Left Column - Lavender */}
      <div className="w-full md:w-1/2 bg-primary p-8 md:p-16 flex flex-col relative min-h-[500px] md:min-h-screen">
        <h1 className="text-[120px] md:text-[200px] font-black text-black leading-none tracking-tighter mt-12 md:mt-0 font-outfit select-none opacity-90">
          Hello
        </h1>

        {/* Portrait Container */}
        <div className="absolute top-[180px] md:top-[120px] left-1/2 -translate-x-1/2 w-[80%] md:w-[60%] aspect-[3/4] bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50 z-20">
          <img 
            src={portraitImg} 
            alt="Reddy Srinivas" 
            className="w-full h-full object-cover transition-all duration-700" 
          />
        </div>

        {/* Bottom Info Card */}
        <div className="mt-auto bg-black p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl z-30 max-w-sm ml-auto mr-auto md:ml-0">
          <h2 className="text-2xl md:text-3xl font-black text-white font-outfit">Reddy Srinivas</h2>
          <p className="text-primary font-bold tracking-widest text-xs uppercase mt-1 opacity-80">
            Data Analyst & Engineer
          </p>
        </div>

        {/* Social Bar */}
        <div className="absolute bottom-8 left-8 flex flex-col gap-4 z-30 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hidden md:flex">
          <a href="https://github.com/srinivasreddy-12" target="_blank" className="text-black hover:scale-125 transition-transform"><Github className="w-5 h-5" /></a>
          <a href="https://www.linkedin.com/in/srinivas-reddy-97507a29a/" target="_blank" className="text-black hover:scale-125 transition-transform"><Linkedin className="w-5 h-5" /></a>
          <a href="#" className="text-black hover:scale-125 transition-transform"><Facebook className="w-5 h-5" /></a>
          <a href="#" className="text-black hover:scale-125 transition-transform"><Instagram className="w-5 h-5" /></a>
        </div>
      </div>

      {/* Right Column - Dark Content */}
      <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center bg-background relative">
        <div className="max-w-xl space-y-12">
          <div className="space-y-6">
            <p className="text-3xl md:text-5xl font-extrabold text-foreground leading-tight font-outfit uppercase tracking-tighter">
              "I am passionate about transforming data into meaningful insights."
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
              I specialize in data analysis, data visualization, and building intelligent systems using modern technologies. My mission is to bridge the gap between raw data and strategic business decisions.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 pt-8">
            <button 
              onClick={() => setIsResumeOpen(true)}
              className="px-10 py-4 rounded-full bg-primary text-black font-black uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20"
            >
              Resume
            </button>
            <a 
              href="#projects"
              className="px-10 py-4 rounded-full bg-white text-black font-black uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              Projects
            </a>
          </div>
        </div>

        {/* Decorative circle */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
}
