import React from 'react';
import { HERO_TEXT, HERO_TITLE } from '../constants';
import { Sparkles, ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToForm = () => {
    const formElement = document.getElementById('contact-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-[90vh] flex flex-col justify-center items-center text-center px-4 py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-4xl mx-auto z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 backdrop-blur-sm text-purple-400 text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          <span>מבצע בלאק פריידיי מיוחד</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-100 to-slate-300 drop-shadow-sm leading-tight">
          {HERO_TITLE}
        </h1>

        <p className="text-lg md:text-2xl text-slate-300 leading-relaxed font-light max-w-2xl mx-auto border-r-4 border-purple-500 pr-6 whitespace-pre-line">
          {HERO_TEXT}
        </p>

        <div className="pt-10">
          <button 
            onClick={scrollToForm}
            className="group flex flex-col items-center gap-2 text-slate-400 hover:text-white transition-colors duration-300"
          >
            <span className="text-sm uppercase tracking-widest">בואו נתחיל</span>
            <div className="p-3 rounded-full border border-slate-700 group-hover:border-purple-500 group-hover:bg-purple-500/10 transition-all duration-300">
              <ArrowDown className="w-6 h-6 animate-bounce" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};