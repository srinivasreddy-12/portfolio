import React from 'react';
import powerbiLogo from '../assets/powerbi.png';
import excelLogo from '../assets/excel.png';

const SKILL_CATEGORIES = [
  {
    title: "Programming",
    skills: [
      { name: 'Python', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
      { name: 'Java', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
      { name: 'C++', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
      { name: 'C', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
    ]
  },
  {
    title: "Web Stack",
    skills: [
      { name: 'HTML', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
      { name: 'CSS', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
      { name: 'JavaScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
    ]
  },
  {
    title: "Data Engine",
    skills: [
      { name: 'MySQL', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
      { name: 'Excel', url: excelLogo },
      { name: 'Power BI', url: powerbiLogo },
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">Tech Stack</h2>
          <div className="h-2 w-32 bg-primary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            The professional tools and technologies I leverage to build data-driven solutions.
          </p>
        </div>

        <div className="space-y-24">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div key={idx} className="relative">
              <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary mb-12 text-center md:text-left">{category.title}</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="group relative">
                    <div className="bg-secondary/40 border border-white/5 p-8 rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center gap-6 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 backdrop-blur-md">
                      <div className="w-16 h-16 relative z-10">
                        <img 
                          src={skill.url} 
                          alt={skill.name} 
                          className="w-full h-full object-contain filter brightness-110 group-hover:scale-125 transition-transform duration-500" 
                        />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
