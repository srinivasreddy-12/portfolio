import React from 'react';

const PROJECTS = [
  {
    title: 'Sales Dashboard (Excel)',
    description: 'Built an interactive Excel dashboard to analyze sales performance, track KPIs, and visualize trends using charts and pivot tables.',
    tags: ['Excel', 'Data Analytics', 'Pivot Tables'],
    githubUrl: 'https://github.com/srinivasreddy-12' 
  },
  {
    title: 'Real-Time Weather Analytics Dashboard',
    description: 'Developed a Power BI dashboard that integrates weather API data to provide real-time insights and 7-day forecasts with interactive visualizations.',
    tags: ['Power BI', 'API Integration', 'Data Viz'],
    githubUrl: 'https://github.com/srinivasreddy-12'
  },
  {
    title: 'AI Game Recommender System',
    description: 'Built an AI-powered system that recommends games based on user preferences using machine learning techniques.',
    tags: ['Python', 'Machine Learning', 'AI'],
    githubUrl: 'https://github.com/srinivasreddy-12'
  },
  {
    title: 'Predicting Human Personality Behavior',
    description: 'Machine learning project that predicts personality traits and behavioral patterns using data-driven models.',
    tags: ['Python', 'Machine Learning', 'Data Science'],
    githubUrl: 'https://github.com/srinivasreddy-12'
  },
  {
    title: 'Restaurant Sitting Management System',
    description: 'Developed a system to manage restaurant seating, optimize table allocation, and improve customer service efficiency.',
    tags: ['Java', 'Algorithms', 'Software Engineering'],
    githubUrl: 'https://github.com/srinivasreddy-12'
  },
  {
    title: 'Health Platform',
    description: 'Designed a platform to manage health-related data and provide useful insights for users.',
    tags: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    githubUrl: 'https://github.com/srinivasreddy-12'
  },
  {
    title: 'Smart AI-Enhanced Adaptive CPU Scheduler Simulator',
    description: 'Developed an AI-powered CPU scheduling simulator that visualizes scheduling algorithms and improves task management efficiency.',
    tags: ['Python', 'Algorithms', 'AI', 'Visualization'],
    githubUrl: 'https://github.com/srinivasreddy-12'
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">Featured Projects</h2>
          <div className="h-2 w-32 bg-primary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            A selection of my best work in data engineering and intelligent systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project, idx) => (
            <div 
              key={idx} 
              className="group flex flex-col justify-between bg-secondary/40 rounded-[2.5rem] p-10 shadow-2xl border border-white/5 hover:border-primary/50 transition-all duration-500 backdrop-blur-sm relative overflow-hidden transform hover:-translate-y-2"
            >
              <div className="space-y-6">
                 <h3 className="text-2xl font-black text-white leading-tight font-outfit uppercase tracking-tighter">{project.title}</h3>
                 <p className="text-muted-foreground leading-relaxed">
                   {project.description}
                 </p>
              </div>

              <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap gap-3">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-full bg-primary/10 text-primary border border-primary/20">
                      {tag}
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
