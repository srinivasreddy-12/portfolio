import React from 'react';
import { Award, Calendar, MapPin, CheckCircle2, FileText, ExternalLink } from 'lucide-react';

export function Training() {
  const trainingPoints = [
    "Learned Python libraries like NumPy and Pandas for exploring and analyzing data, and Matplotlib and Seaborn for creating visualizations.",
    "Gained hands-on experience with the Power BI tool to make interactive and clear visual reports.",
    "Acquired foundational knowledge of SQL for querying, filtering, and managing databases.",
    "Practiced basic machine learning using Scikit-learn, trained ML models, and built a project to predict human behavior by analyzing a deepfake dataset using machine learning techniques."
  ];

  return (
    <section id="training" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">Professional Training</h2>
          <div className="h-2 w-32 bg-primary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            Specialized workshops and hands-on industrial training programs.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="group relative bg-secondary/40 p-10 md:p-16 rounded-[4rem] border border-white/5 hover:border-primary/50 shadow-2xl transition-all duration-700 backdrop-blur-md">
            
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 mb-16">
              <div className="space-y-6">
                <div className="inline-flex items-center px-5 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-black uppercase tracking-[0.2em]">
                  <Award className="w-4 h-4 mr-2" />
                  Summer Training 2025
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-white group-hover:text-primary transition-colors leading-tight font-outfit uppercase tracking-tighter">
                  From Data to Decisions: <br/> A Hands-on Approach to Data Science
                </h3>
                <div className="flex flex-wrap gap-6 text-muted-foreground font-bold uppercase tracking-widest text-[10px]">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Punjab, India
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    June – July 2025
                  </div>
                </div>
              </div>
              
              <div className="flex-shrink-0">
                <a 
                  href="https://drive.google.com/file/d/1GPagCbXTc0DPwuj3nwAmctcdARsfxXxh/view?usp=sharing" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-3xl bg-primary text-black font-black uppercase tracking-widest text-xs hover:scale-105 shadow-xl shadow-primary/20 transition-all"
                >
                  <FileText className="w-5 h-5" />
                  Certificate
                  <ExternalLink className="w-4 h-4 opacity-70" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {trainingPoints.map((point, idx) => (
                <div key={idx} className="flex gap-6 p-8 bg-black/40 rounded-[2.5rem] border border-white/5 group/item hover:border-primary/30 transition-all duration-500">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-6 h-6 text-primary group-hover/item:scale-125 transition-transform" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed font-medium">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
