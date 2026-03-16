import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const EDUCATION_DATA = [
  {
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "Bachelor of Technology - Computer Science and Engineering",
    details: "CGPA: 6.1",
    period: "Aug 2023 - Present",
    status: "In Progress"
  },
  {
    institution: "Sri Chaitanya Junior College",
    location: "Visakhapatnam, Andhra Pradesh",
    degree: "Intermediate",
    details: "Percentage: 84%",
    period: "March 2023",
    status: "Completed"
  },
  {
    institution: "Sri Prakash Vidyaniketan",
    location: "Tuni, Andhra Pradesh",
    degree: "Matriculation",
    details: "Percentage: 77%",
    period: "March 2019",
    status: "Completed"
  }
];

export function Education() {
  return (
    <section id="education" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">Academic Journey</h2>
          <div className="h-2 w-32 bg-primary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            A track record of dedication and academic excellence in Computer Science and Engineering.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary/20 transform md:-translate-x-1/2 rounded-full hidden md:block"></div>

          {EDUCATION_DATA.map((item, index) => (
            <div 
              key={index}
              className={`relative mb-24 flex flex-col md:flex-row items-center w-full ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className="absolute left-4 md:left-1/2 top-0 w-8 h-8 bg-black border-[3px] border-primary rounded-full transform md:-translate-x-1/2 z-10 shadow-[0_0_20px_rgba(209,196,233,0.3)] flex items-center justify-center">
                 <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              </div>

              <div className={`hidden md:flex w-1/2 px-16 justify-${index % 2 === 0 ? 'end' : 'start'} text-primary font-black uppercase tracking-[0.3em] text-xs`}>
                  {item.period}
              </div>

              <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-16">
                <div className="group relative bg-secondary/40 p-10 rounded-[2.5rem] border border-white/5 hover:border-primary/50 transition-all duration-500 backdrop-blur-sm shadow-2xl">
                  {/* Status */}
                  <div className="absolute top-6 right-8">
                    <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                      item.status === 'Completed' 
                      ? 'bg-primary/10 text-primary border-primary/20' 
                      : 'bg-white/10 text-white border-white/20'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                      <GraduationCap className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white leading-tight font-outfit uppercase tracking-tighter mb-2">{item.institution}</h3>
                      <p className="text-xs text-muted-foreground font-black uppercase tracking-widest flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-primary" /> {item.location}
                      </p>
                    </div>

                    <div className="p-6 bg-black/40 rounded-3xl border border-white/5">
                      <p className="font-black text-white text-lg uppercase tracking-tight mb-2 mb-1">{item.degree}</p>
                      <div className="flex items-center gap-2 text-primary">
                        <Award className="w-4 h-4" />
                        <span className="font-black uppercase tracking-widest text-[10px]">{item.details}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
