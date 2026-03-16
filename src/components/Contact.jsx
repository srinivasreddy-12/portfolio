import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, ExternalLink, MapPin, Phone, Twitter, Facebook, Instagram } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! Your message has been sent.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">Let's Connect</h2>
          <div className="h-2 w-32 bg-primary mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            Ready to collaborate or have a question? I'm always open to discussing new projects.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-20">
          {/* Info Side */}
          <div className="lg:w-1/3 space-y-12">
            <div className="space-y-10">
              <a href="mailto:reddysrinu76010@gmail.com" className="group flex items-start gap-6">
                 <div className="w-16 h-16 bg-primary/20 rounded-3xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-2xl">
                    <Mail className="w-8 h-8 text-primary" />
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Email Me</h4>
                    <p className="text-xl font-bold text-white break-all">reddysrinu76010@gmail.com</p>
                 </div>
              </a>

              <div className="group flex items-start gap-6">
                 <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-2xl border border-white/5">
                    <Phone className="w-8 h-8 text-white" />
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Call Me</h4>
                    <p className="text-xl font-bold text-white">+91 7075829695</p>
                 </div>
              </div>

              <div className="group flex items-start gap-6">
                 <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-2xl border border-white/5">
                    <MapPin className="w-8 h-8 text-white" />
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Location</h4>
                    <p className="text-xl font-bold text-white">Punjab, India</p>
                 </div>
              </div>
            </div>

            <div className="pt-8 flex gap-6">
               <a href="https://www.linkedin.com/in/srinivas-reddy-97507a29a/" target="_blank" className="p-4 bg-secondary rounded-2xl hover:bg-primary hover:text-black transition-all shadow-xl"><Linkedin className="w-5 h-5" /></a>
               <a href="https://github.com/srinivasreddy-12" target="_blank" className="p-4 bg-secondary rounded-2xl hover:bg-primary hover:text-black transition-all shadow-xl"><Github className="w-5 h-5" /></a>
               <a href="#" className="p-4 bg-secondary rounded-2xl hover:bg-primary hover:text-black transition-all shadow-xl"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit} className="bg-secondary/40 border border-white/5 p-12 md:p-16 rounded-[4rem] shadow-2xl backdrop-blur-md space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-4">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full bg-black/40 border border-white/5 rounded-3xl px-8 py-5 text-white placeholder:text-muted-foreground/30 focus:border-primary/50 focus:outline-none transition-colors shadow-inner"
                      required
                    />
                 </div>
                 <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-4">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-black/40 border border-white/5 rounded-3xl px-8 py-5 text-white placeholder:text-muted-foreground/30 focus:border-primary/50 focus:outline-none transition-colors shadow-inner"
                      required
                    />
                 </div>
              </div>
              
              <div className="space-y-4">
                 <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-4">Your Message</label>
                 <textarea 
                   name="message"
                   value={formData.message}
                   onChange={handleChange}
                   placeholder="How can I help you?"
                   rows="6"
                   className="w-full bg-black/40 border border-white/5 rounded-3xl px-8 py-5 text-white placeholder:text-muted-foreground/30 focus:border-primary/50 focus:outline-none transition-colors shadow-inner resize-none"
                   required
                 ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full md:w-auto px-16 py-6 rounded-full bg-primary text-black font-black uppercase tracking-[0.2em] text-xs hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/20 flex items-center justify-center gap-4"
              >
                Send Message
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
      
      {/* Decorative Blob */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -z-10"></div>
    </section>
  );
}
