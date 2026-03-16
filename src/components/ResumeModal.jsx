import React, { useEffect } from 'react';
import { X, Download, FileText, ExternalLink, ArrowLeft } from 'lucide-react';

export function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl h-[90vh] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-800 flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-black font-bold rounded-xl hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
              aria-label="Back to home"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
            <div className="w-[1px] h-6 bg-gray-200 dark:bg-gray-800 mx-2 hidden sm:block"></div>
            <div className="hidden sm:flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground leading-tight">Resume / CV</h3>
                <p className="text-xs text-muted-foreground">Reddy Srinivas - Portfolio Resume</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <a 
              href="https://drive.google.com/uc?export=download&id=1N5QW19WOrPu73tQrB3MbLtFKt4V7iSvv"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
            >
              <Download className="w-4 h-4" />
              Download
            </a>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-secondary rounded-xl transition-colors group"
              aria-label="Close modal"
            >
              <X className="w-6 h-6 text-muted-foreground group-hover:text-foreground" />
            </button>
          </div>
        </div>

        {/* Content - Iframe */}
        <div className="flex-1 w-full bg-gray-50 dark:bg-black/20 relative">
          <iframe 
            src="https://drive.google.com/file/d/1N5QW19WOrPu73tQrB3MbLtFKt4V7iSvv/preview" 
            className="w-full h-full border-none"
            title="Resume Preview"
            allow="autoplay"
          ></iframe>
        </div>

        {/* Footer (Mobile Download Only) */}
        <div className="sm:hidden p-4 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
          <a 
            href="https://drive.google.com/uc?export=download&id=1N5QW19WOrPu73tQrB3MbLtFKt4V7iSvv"
            className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-white font-semibold rounded-2xl shadow-lg shadow-primary/20"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
}
