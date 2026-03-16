import React from 'react';
import { Mail, Linkedin, Github, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 pt-20 pb-10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Column 1 - Credits */}
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-xl font-black font-outfit tracking-tighter">Reddy Srinivas</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[200px] mx-auto md:mx-0">
              Transforming data into strategic insights and creating intelligent solutions.
            </p>
            <div className="pt-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground opacity-50">
                &copy; {new Date().getFullYear()} by Reddy Srinivas.
              </p>
            </div>
          </div>

          {/* Column 2 - Contact */}
          <div className="space-y-6 text-center md:text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Contact</h4>
            <div className="flex flex-col gap-3 font-medium text-sm">
              <a href="tel:+917075829695" className="hover:text-primary transition-colors">+91 7075829695</a>
              <a href="mailto:reddysrinu76010@gmail.com" className="hover:text-primary transition-colors">reddysrinu76010@gmail.com</a>
            </div>
          </div>

          {/* Column 3 - Social */}
          <div className="space-y-6 text-center md:text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Follow</h4>
            <div className="flex flex-col gap-3 font-medium text-sm">
              <a href="https://www.linkedin.com/in/srinivas-reddy-97507a29a/" target="_blank" className="hover:text-primary transition-colors">LinkedIn</a>
              <a href="https://github.com/srinivasreddy-12" target="_blank" className="hover:text-primary transition-colors">GitHub</a>
              <a href="#" className="hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            </div>
          </div>

          {/* Column 4 - Legal */}
          <div className="space-y-6 text-center md:text-left">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Legal</h4>
            <div className="flex flex-col gap-3 font-medium text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Accessibility Statement</a>
            </div>
          </div>
        </div>

        {/* Powered by tag */}
        <div className="pt-10 border-t border-white/5 flex flex-col items-center gap-4 text-center">
           <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
             Powered and secured by Antigravity AI
           </p>
        </div>
      </div>
    </footer>
  );
}
