import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Menu, Presentation, BookOpen, Volume2, VolumeX } from 'lucide-react';
import { slides } from '../data/slides';

export default function SlideViewer() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [isReading, setIsReading] = useState(false);

  const slide = slides[currentSlide];

  useEffect(() => {
    if (isReading) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(`${slide.title}. ${slide.speakerNotes}`);
      window.speechSynthesis.speak(utterance);
    } else {
      window.speechSynthesis.cancel();
    }
    
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [currentSlide, isReading, slide]);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(curr => curr + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(curr => curr - 1);
    }
  };

  const goToSlide = (idx: number) => {
    if (idx !== currentSlide) {
      setDirection(idx > currentSlide ? 1 : -1);
      setCurrentSlide(idx);
    }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-slate-900 text-white overflow-hidden">
      {/* Top Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800 z-20 shadow-xl">
        <div className="flex items-center gap-3">
          <Presentation className="text-primary-500 w-6 h-6" />
          <h1 className="font-display font-semibold text-lg tracking-wide hidden sm:block">
            Phishing Awareness Training
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-sm text-slate-400 hidden sm:block">
            Slide {currentSlide + 1} of {slides.length}
          </div>
          <button 
            onClick={() => setIsReading(!isReading)}
            className={`p-2 rounded-lg transition-colors ${isReading ? 'bg-primary-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            title={isReading ? "Stop Reading" : "Read Aloud"}
          >
            {isReading ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
          <button 
            onClick={() => setShowNotes(!showNotes)}
            className={`p-2 rounded-lg transition-colors ${showNotes ? 'bg-primary-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
            title="Toggle Speaker Notes"
          >
            <BookOpen className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 text-slate-400 hover:bg-slate-800 rounded-lg transition-colors hidden md:block"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Slide Menu Dropdown (Desktop) */}
        <AnimatePresence>
          {showMenu && (
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="absolute left-0 top-0 bottom-0 w-64 bg-slate-950 border-r border-slate-800 overflow-y-auto z-10 hidden md:block shadow-2xl"
            >
              <div className="p-4">
                <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Presentations Slides</h3>
                <ul className="space-y-1">
                  {slides.map((s, idx) => (
                    <li key={idx}>
                      <button
                        onClick={() => { goToSlide(idx); setShowMenu(false); }}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                          idx === currentSlide ? 'bg-primary-900/50 text-primary-300 border border-primary-800/50' : 'text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        {idx + 1}. {s.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Slide Stage */}
        <main className="flex-1 flex flex-col items-center justify-center relative p-2 sm:p-6 lg:p-10 overflow-hidden bg-slate-50/50">
          <div className="w-full h-full max-w-7xl max-h-[850px] bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden relative text-slate-900 border border-slate-200/60 ring-1 ring-slate-900/5 flex flex-col">
            <AnimatePresence custom={direction} initial={false}>
              <motion.div
                key={currentSlide}
                custom={direction}
                variants={{
                  enter: (dir: number) => ({
                    x: dir > 0 ? 80 : -80,
                    opacity: 0,
                    scale: 0.98
                  }),
                  center: {
                    x: 0,
                    opacity: 1,
                    scale: 1
                  },
                  exit: (dir: number) => ({
                    x: dir > 0 ? -80 : 80,
                    opacity: 0,
                    scale: 0.98
                  })
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full bg-white flex flex-col overflow-y-auto"
              >
                {slide.component()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Speaker Notes Overlay */}
        <AnimatePresence>
          {showNotes && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 320, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="bg-slate-950 border-l border-slate-800 overflow-y-auto hidden lg:block shadow-2xl"
            >
              <div className="p-6 w-80">
                <h3 className="text-primary-400 font-medium mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Speaker Notes
                </h3>
                <div className="prose prose-invert prose-sm">
                  <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{slide.speakerNotes}</p>
                </div>
                
                <h3 className="text-slate-400 font-medium mb-2 mt-8 text-sm">Visual Suggestions</h3>
                <p className="text-sm text-slate-500 italic bg-slate-900 p-3 rounded-lg border border-slate-800">{slide.visualSuggestion}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <footer className="h-20 bg-slate-950 border-t border-slate-800 flex flex-col justify-center px-6 z-20">
        <div className="flex items-center justify-between max-w-5xl mx-auto w-full">
          <div className="w-1/3 flex justify-start">
             <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:bg-slate-800"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Previous</span>
            </button>
          </div>
          
          <div className="w-1/3 flex justify-center mt-2 sm:mt-0">
             <div className="flex gap-1.5 h-1.5 items-center">
                {slides.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => goToSlide(idx)}
                    className={`h-full rounded-full transition-all duration-300 ${
                      idx === currentSlide ? 'w-6 bg-primary-500' : 'w-1.5 bg-slate-700 hover:bg-slate-500'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
             </div>
          </div>

          <div className="w-1/3 flex justify-end">
            <button
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 focus:ring-offset-gray-950 disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-primary-900/50"
            >
              <span className="hidden sm:inline">{currentSlide === slides.length - 1 ? 'Finish' : 'Next'}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
