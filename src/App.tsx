/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SlideViewer from './components/SlideViewer';

import React, { useState, useEffect } from 'react';
import { Home, BookOpen, UserX, Search, Globe, FileText, CheckSquare, Award, Menu, X, Trophy, Shield, Star } from 'lucide-react';
import { motion, AnimatePresence, animate } from 'motion/react';
import { HomeModule } from './modules/HomeModule';
import { BasicsModule } from './modules/BasicsModule';
import { SocialModule } from './modules/SocialModule';
import { SpotThePhish } from './components/SpotThePhish';
import { WebsitesModule } from './modules/WebsitesModule';
import { CasesModule } from './modules/CasesModule';
import { InteractiveQuiz } from './components/InteractiveQuiz';
import { CertificateSlide } from './components/CertificateSlide';

function CountingNumber({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const controls = animate(displayValue, value, {
      duration: 1,
      ease: 'easeOut',
      onUpdate(val) {
        setDisplayValue(Math.round(val));
      }
    });
    return controls.stop;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <>{displayValue}</>;
}

export type ModuleId = 'home' | 'basics' | 'social' | 'spot' | 'websites' | 'cases' | 'quiz' | 'certificate';

export const MODULES = [
  { id: 'home', title: 'Dashboard Home', icon: Home },
  { id: 'basics', title: 'Phishing Basics', icon: BookOpen },
  { id: 'social', title: 'Social Engineering', icon: UserX },
  { id: 'spot', title: 'Spot the Scam', icon: Search },
  { id: 'websites', title: 'Fake Websites', icon: Globe },
  { id: 'cases', title: 'Case Studies', icon: FileText },
  { id: 'quiz', title: 'Final Assessment', icon: CheckSquare },
  { id: 'certificate', title: 'Certificate', icon: Award },
];

export default function App() {
  const [currentModule, setCurrentModule] = useState<ModuleId>('home');
  const [xp, setXp] = useState(0);
  const [completedModules, setCompletedModules] = useState<ModuleId[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const addXp = (amount: number) => setXp(p => p + amount);
  
  const markCompleted = (id: ModuleId) => {
    if (!completedModules.includes(id)) {
      setCompletedModules([...completedModules, id]);
      addXp(50); // Module completion bonus
    }
  };

  const QuizQuestions = [
      {
        scenario: "You receive an email from IT saying your password expires in 1 hour. It contains a link to 'outlook-portal-update.com'. What do you do?",
        options: [
          "Click the link and update the password quickly.",
          "Forward the email to your colleagues.",
          "Ignore it and wait to see if you get locked out.",
          "Report it to IT and do not click the link."
        ],
        correctAnswer: 3,
        explanation: "Always report suspicious emails. 'outlook-portal-update.com' is a fake domain."
      },
      {
        scenario: "A website is always safe and legitimate if it has a padlock icon in the browser (HTTPS).",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation: "False. HTTPS only means the connection is encrypted. Anyone can get an SSL certificate."
      },
      {
        scenario: "You accidentally clicked a phishing link and entered your corporate password. Next step?",
        options: [
          "Wait to see what happens.",
          "Clear your browser history.",
          "Contact the IT incident response team immediately.",
          "Run an antivirus scan."
        ],
        correctAnswer: 2,
        explanation: "Speed is critical to mitigate the damage."
      }
  ];

  const renderModule = () => {
    switch (currentModule) {
      case 'home':
        return <HomeModule onStart={() => setCurrentModule('basics')} xp={xp} completed={completedModules.length} total={7} />;
      case 'basics':
        return <BasicsModule onComplete={() => markCompleted('basics')} />;
      case 'social':
        return <SocialModule onComplete={() => markCompleted('social')} onXpEarned={addXp} />;
      case 'spot':
        return <SpotThePhish onFind={(points) => addXp(points)} onComplete={() => markCompleted('spot')} />;
      case 'websites':
        return <WebsitesModule onComplete={() => markCompleted('websites')} />;
      case 'cases':
        return <CasesModule onComplete={() => markCompleted('cases')} />;
      case 'quiz':
        return <InteractiveQuiz questions={QuizQuestions} onCorrect={(p) => addXp(p)} onComplete={() => markCompleted('quiz')} />;
      case 'certificate':
        return <CertificateSlide onComplete={() => markCompleted('certificate')} />;
      default:
        return <div>Module not found</div>;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      {/* Mobile sidebar overlay */}
      {!sidebarOpen && (
        <button 
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden fixed bottom-6 right-6 bg-primary-600 text-white p-4 rounded-full shadow-2xl z-50 hover:bg-primary-500 transition-transform hover:scale-105"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed lg:relative z-40 w-72 h-full bg-slate-900 text-white transition-transform duration-300 ease-in-out flex flex-col shadow-2xl shadow-slate-900/50 border-r border-slate-800`}>
         <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-primary-500/20">
                 <Shield className="w-6 h-6 text-white" />
               </div>
               <div className="hidden sm:block">
                 <div className="font-display font-bold text-xl tracking-wide leading-tight">Secure<span className="text-primary-400">Click</span></div>
                 <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mt-0.5">Phishing Prevention Training</div>
               </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white p-2">
               <X className="w-6 h-6" />
            </button>
         </div>

         <div className="p-6 pb-2 border-b border-slate-800">
            <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 shadow-inner flex items-center justify-between mb-4">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center shrink-0 border border-amber-500/30 text-amber-500">
                    <Star className="w-6 h-6 fill-current" />
                 </div>
                 <div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total XP</div>
                    <div className="text-2xl font-display font-bold text-white"><CountingNumber value={xp} /></div>
                 </div>
               </div>
            </div>
            
            <div className="space-y-2">
               <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current Rank</div>
               <div className="flex items-center gap-2 text-sm font-medium">
                  {xp >= 500 ? (
                    <span className="text-emerald-400 flex items-center gap-1.5"><Shield className="w-4 h-4 fill-current"/> Cyber Guardian</span>
                  ) : xp >= 250 ? (
                    <span className="text-blue-400 flex items-center gap-1.5"><Search className="w-4 h-4 fill-current"/> Phishing Detective</span>
                  ) : xp >= 100 ? (
                    <span className="text-amber-400 flex items-center gap-1.5"><BookOpen className="w-4 h-4 fill-current"/> Security Beginner</span>
                  ) : (
                    <span className="text-slate-400 flex items-center gap-1.5"><UserX className="w-4 h-4"/> Trainee</span>
                  )}
               </div>
            </div>
         </div>

         <nav className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-hide">
            {MODULES.map((mod) => {
               const isActive = currentModule === mod.id;
               const isCompleted = completedModules.includes(mod.id as ModuleId);
               
               return (
                  <button
                     key={mod.id}
                     onClick={() => {
                       setCurrentModule(mod.id as ModuleId);
                       if (window.innerWidth < 1024) setSidebarOpen(false);
                     }}
                     className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all ${
                        isActive 
                           ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20 font-bold' 
                           : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 font-medium'
                     }`}
                  >
                     <mod.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                     <span className="flex-1 text-left">{mod.title}</span>
                     {isCompleted && !isActive && <CheckSquare className="w-4 h-4 text-green-500" />}
                  </button>
               )
            })}
         </nav>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 relative overflow-y-auto bg-slate-50">
         <AnimatePresence mode="wait">
            <motion.div
               key={currentModule}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               transition={{ duration: 0.2, ease: "easeOut" }}
               className="min-h-full"
            >
               {renderModule()}
            </motion.div>
         </AnimatePresence>
      </main>
    </div>
  );
}
