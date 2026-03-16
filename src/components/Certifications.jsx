import React from 'react';
import { Award, ExternalLink, FileText, Verified } from 'lucide-react';

const CERTIFICATIONS = [
  {
    title: "Computational Theory: Language Principle & Finite Automata Theory",
    issuer: "Infosys Springboard",
    link: "https://drive.google.com/file/d/1EJbmBhjdghpNw66ApfqXayRpJa8asmGr/view?usp=drive_link",
    icon: <Verified className="w-5 h-5 text-blue-300" />
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL (IIT Kharagpur)",
    link: "https://drive.google.com/file/d/17aGKR_Pu8l1CsxfXKKZAWWV-R9DKOz__/view?usp=sharing",
    icon: <Verified className="w-5 h-5 text-cyan-300" />
  },
  {
    title: "Computer Communications Specialization",
    issuer: "Coursera (University of Colorado)",
    link: "https://drive.google.com/file/d/1-Z2s97pKjjqDv6wW4za6YStmTKHkdyro/view?usp=sharing",
    icon: <Verified className="w-5 h-5 text-indigo-300" />
  },
  {
    title: "Peer-to-Peer Protocols and Local Area Networks",
    issuer: "Coursera (University of Colorado)",
    link: "https://drive.google.com/file/d/1XBpByzZ1xNtp01xH5DNRH8NeRIc1l8EB/view?usp=sharing",
    icon: <Verified className="w-5 h-5 text-orange-300" />
  },
  {
    title: "TCP/IP and Advanced Topics",
    issuer: "Coursera (University of Colorado)",
    link: "https://drive.google.com/file/d/1LsiVjONRZrDdRF4AuyiWjbu0GldlfX9V/view?usp=sharing",
    icon: <Verified className="w-5 h-5 text-rose-300" />
  },
  {
    title: "Packet Switching Networks and Algorithms",
    issuer: "Coursera (University of Colorado)",
    link: "https://drive.google.com/file/d/1C454do3ARqSul5oiyplOmOWwTtIt1sS0/view?usp=sharing",
    icon: <Verified className="w-5 h-5 text-teal-300" />
  },
  {
    title: "Build Generative AI Apps and Solutions with No-Code Tools",
    issuer: "Infosys Springboard",
    link: "https://drive.google.com/file/d/1SZtSyoYJ67632Xc4vjqyeNC_eYHhxydB/view?usp=drive_link",
    icon: <Verified className="w-5 h-5 text-emerald-300" />
  },
  {
    title: "ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM",
    issuer: "Infosys Springboard",
    link: "https://drive.google.com/file/d/1EZSSVqekHU3M1Yq73qocDkHtUq15EzlF/view?usp=sharing",
    icon: <Verified className="w-5 h-5 text-purple-300" />
  }
];

export function Certifications() {
  return (
    <section id="certifications" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">Certifications</h2>
          <div className="h-2 w-32 bg-primary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            A comprehensive track record of specialized training and industry accolades.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert, index) => (
            <div 
              key={index}
              className="group relative bg-secondary/40 p-10 rounded-[2.5rem] border border-white/5 hover:border-primary/50 hover:shadow-2xl transition-all duration-500 backdrop-blur-sm flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Award className="w-7 h-7 text-primary" />
                  </div>
                  {cert.icon}
                </div>
                
                <h3 className="text-xl md:text-2xl font-black text-white mb-3 font-outfit uppercase tracking-tighter leading-tight group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                <p className="text-sm text-primary font-bold uppercase tracking-[0.2em] opacity-80 mb-8">
                  {cert.issuer}
                </p>
              </div>

              <div className="pt-6 border-t border-white/5">
                <a 
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-white font-black uppercase tracking-widest text-xs hover:text-primary transition-all group/link"
                >
                  <FileText className="w-4 h-4 group-hover/link:rotate-12 transition-transform" />
                  View Certificate
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
