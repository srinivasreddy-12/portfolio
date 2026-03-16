import React from 'react';
import { User, Code, Database, LineChart } from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'Data Analytics',
    icon: <LineChart className="w-6 h-6 text-primary" />,
    description: 'Transforming raw data into meaningful dashboards and insights.'
  },
  {
    title: 'Programming',
    icon: <Code className="w-6 h-6 text-blue-500" />,
    description: 'Building intelligent applications, AI systems, and simulation tools.'
  },
  {
    title: 'Data Engineering',
    icon: <Database className="w-6 h-6 text-emerald-500" />,
    description: 'Designing data-driven platforms and optimizing structured workflows.'
  }
];

export function About() {
  return (
    <section id="about" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">About Me</h2>
          <div className="h-2 w-32 bg-primary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            A dedicated Computer Science student with a passion for data and intelligent systems.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Who I Am</h3>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              "I am a Computer Science student with strong skills in data analytics, programming, and visualization tools. I enjoy building data-driven applications and intelligent systems that solve real-world problems. My experience includes developing dashboards, AI-based applications, and simulation tools."
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently, my focus is bridging the gap between raw data and strategic business decisions by leveraging modern frameworks, analytics tools, and machine learning models.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {HIGHLIGHTS.map((item, index) => (
              <div 
                key={index}
                className="bg-secondary/40 border border-white/5 p-8 rounded-[2.5rem] shadow-2xl hover:border-primary/50 transition-all group"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-2xl font-bold text-white mb-3 font-outfit">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
            {/* Empty block to fill out the 2x2 grid if desired, or make one span 2 cols */}
            <div className="sm:col-span-2 bg-gradient-to-br from-primary/10 to-blue-500/10 border border-primary/20 p-6 rounded-2xl flex items-center justify-center">
              <p className="text-center font-medium text-primary">
                Always eager to learn new technologies and tackle challenging problems!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
