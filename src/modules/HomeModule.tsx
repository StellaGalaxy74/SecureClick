import React, { useEffect, useState } from 'react';
import { Shield, Play, Award, Target, BookOpen } from 'lucide-react';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';

function CountingNumber({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(displayValue, value, {
      duration: 1,
      ease: 'easeOut',
      onUpdate(val) {
        setDisplayValue(Math.round(val));
      }
    });
    return controls.stop;
  }, [value]);

  return <>{displayValue}</>;
}

export function HomeModule({ 
  onStart, xp, completed, total 
}: { 
  onStart: () => void; 
  xp: number; 
  completed: number; 
  total: number;
}) {
  const progress = Math.round((completed / total) * 100) || 0;

  return (
    <div className="max-w-5xl mx-auto p-6 lg:p-12 w-full">
      <div className="flex flex-col md:flex-row gap-8 items-center bg-slate-900 rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary-500/40 via-transparent to-transparent"></div>
        </div>
        <div className="flex-1 relative z-10 text-white">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm font-medium mb-6 border border-primary-500/30">
            <Shield className="w-4 h-4" /> Enterprise Security
          </div>
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-4 leading-tight">
            Learn to Defend Against <span className="text-primary-400">Cyber Threats</span>
          </h1>
          <p className="text-slate-300 text-lg mb-8 max-w-xl">
            Understand how phishing works, spot social engineering tactics, and protect our organization with interactive, real-world simulations.
          </p>
          <button 
            onClick={onStart}
            className="flex items-center gap-2 bg-primary-500 hover:bg-primary-400 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary-500/30"
          >
            Start Training <Play className="w-5 h-5 fill-current" />
          </button>
        </div>
        <div className="w-56 h-56 lg:w-72 lg:h-72 relative shrink-0">
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-full h-full bg-slate-800 rounded-full border-8 border-slate-700/50 flex items-center justify-center relative z-10 shadow-2xl shadow-primary-500/20"
          >
             <Shield className="w-24 h-24 lg:w-32 lg:h-32 text-primary-500" />
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:border-primary-200 transition-colors">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 mb-1">Your Progress</h3>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-4 mb-2 overflow-hidden relative">
            <motion.div 
              className="absolute left-0 top-0 bottom-0 bg-blue-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          <p className="text-sm font-medium text-slate-500">{completed} of {total} Modules (<CountingNumber value={progress} />%)</p>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:border-amber-200 transition-colors">
          <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center mb-4">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 mb-1">Experience Points</h3>
          <p className="text-3xl font-display font-bold text-amber-500"><CountingNumber value={xp} /> <span className="text-sm text-slate-500 font-sans">XP</span></p>
          <p className="text-sm font-medium text-slate-500 mt-2">Earn XP by completing modules & challenges.</p>
        </div>
        
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:border-emerald-200 transition-colors">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 mb-1">Est. Time</h3>
          <p className="text-3xl font-display font-bold text-emerald-600">45 <span className="text-sm text-slate-500 font-sans">Mins</span></p>
          <p className="text-sm font-medium text-slate-500 mt-2">Self-paced interactive learning format.</p>
        </div>
      </div>
    </div>
  );
}
