import React from 'react';
import { Hero } from './components/Hero';
import { ContactForm } from './components/ContactForm';
import { Cpu } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-purple-500 selection:text-white flex flex-col">
      {/* Abstract Background pattern */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-700"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Navigation / Header Logo */}
      <header className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Cpu className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight">Bar AI</span>
          </div>
          <div className="text-xs md:text-sm text-slate-400">
            Black Friday Special
          </div>
        </div>
      </header>

      <main className="flex-grow z-10 pt-16">
        <Hero />
        <ContactForm />
      </main>

      <footer className="z-10 bg-slate-950 border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Bar AI Services. כל הזכויות שמורות.</p>
          <p className="mt-2 text-xs">נבנה באמצעות טכנולוגיות Web מתקדמות</p>
        </div>
      </footer>
    </div>
  );
};

export default App;