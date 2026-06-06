import React, { useState } from 'react';
import { UserX, Shield, AlertTriangle, Eye, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SCENARIOS = [
  {
    id: 1,
    title: "The Urgent Gift Cards",
    context: "You receive an email from the 'CEO' at 4:30 PM on a Friday. 'I am stuck in a client meeting and need you to purchase twenty $100 Apple gift cards for a partner presentation. Email me the codes immediately.'",
    trigger: "Authority & Urgency",
    options: [
      { text: "Respond and buy the cards to help out.", isCorrect: false, explanation: "Never rush financial requests, even from executives." },
      { text: "Ignore it, it's definitely spam.", isCorrect: false, explanation: "Ignoring it leaves others at risk. Report it." },
      { text: "Verify by contacting the CEO via Slack or phone.", isCorrect: true, explanation: "Correct! Always verify out-of-band for unusual requests from authority figures." }
    ]
  },
  {
    id: 2,
    title: "HR Salary Update",
    context: "An email from 'Human Resources' outlines a new mandatory benefits restructuring. Attached is a document named 'Q4_Salary_Adjustments.xls'.",
    trigger: "Curiosity & Fear",
    options: [
      { text: "Open the file to see if your salary changed.", isCorrect: false, explanation: "Attackers use curiosity to deliver malware via Office macros." },
      { text: "Do not open, verify with actual HR department.", isCorrect: true, explanation: "Correct! Never open unexpected attachments, especially those promising sensitive data." },
      { text: "Forward to your manager to ask if it's real.", isCorrect: false, explanation: "Forwarding could spread the malicious file. Ask them via chat instead." }
    ]
  }
];

export function SocialModule({ onComplete, onXpEarned }: { onComplete: () => void, onXpEarned: (xp: number) => void }) {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleSelect = (idx: number) => {
    if (showFeedback) return;
    setSelectedOption(idx);
    setShowFeedback(true);
    
    const isCorrect = SCENARIOS[currentScenario].options[idx].isCorrect;
    if (isCorrect) {
      onXpEarned(25);
    }
  };

  const handleNext = () => {
    if (currentScenario < SCENARIOS.length - 1) {
      setCurrentScenario(c => c + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setCompleted(true);
      onComplete();
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 lg:p-12 w-full pb-24">
      <div className="mb-10">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-4 tracking-tight">Social Engineering Simulator</h2>
        <p className="text-lg text-slate-600 max-w-2xl">
          Attackers hack human psychology, not systems. They invoke strong emotions so you react without thinking.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="bg-red-100 text-red-600 p-3 rounded-lg"><AlertTriangle className="w-6 h-6" /></div>
           <div className="font-bold text-slate-900">Fear / Urgency</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="bg-blue-100 text-blue-600 p-3 rounded-lg"><Shield className="w-6 h-6" /></div>
           <div className="font-bold text-slate-900">Authority</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="bg-amber-100 text-amber-500 p-3 rounded-lg"><Eye className="w-6 h-6" /></div>
           <div className="font-bold text-slate-900">Curiosity</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="bg-emerald-100 text-emerald-600 p-3 rounded-lg"><CheckCircle2 className="w-6 h-6" /></div>
           <div className="font-bold text-slate-900">Trust</div>
        </div>
      </div>

      {completed ? (
        <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-12 text-center shadow-sm">
           <div className="w-20 h-20 bg-green-100 text-green-600 mx-auto rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10" />
           </div>
           <h3 className="text-3xl font-bold text-green-900 mb-4">Simulations Complete</h3>
           <p className="text-xl text-green-800">You earned +50 XP for completing the module!</p>
        </div>
      ) : (
        <div className="bg-white border text-left border-slate-200 shadow-xl rounded-3xl overflow-hidden shadow-slate-200/50">
          <div className="bg-slate-900 text-white p-8">
             <div className="flex justify-between items-center mb-6">
                <span className="text-primary-400 font-mono text-sm tracking-widest uppercase font-bold">Scenario {currentScenario + 1} of {SCENARIOS.length}</span>
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded text-xs font-bold border border-slate-700">Exploits: {SCENARIOS[currentScenario].trigger}</span>
             </div>
             <h3 className="text-2xl font-bold mb-4">{SCENARIOS[currentScenario].title}</h3>
             <p className="text-lg text-slate-300 leading-relaxed bg-slate-800/50 p-6 rounded-xl border-l-4 border-primary-500 italic">
               "{SCENARIOS[currentScenario].context}"
             </p>
          </div>
          <div className="p-8">
            <h4 className="font-bold text-slate-900 mb-6 text-xl">How do you respond?</h4>
            <div className="space-y-4">
              {SCENARIOS[currentScenario].options.map((opt, idx) => {
                let btnStyle = "bg-white border-slate-200 hover:border-primary-400 hover:shadow-md text-slate-700";
                if (showFeedback) {
                  if (idx === selectedOption) {
                    btnStyle = opt.isCorrect ? "bg-green-50 border-green-500 text-green-900 ring-2 ring-green-500/20" : "bg-red-50 border-red-300 text-red-900";
                  } else if (opt.isCorrect) {
                    btnStyle = "bg-green-50/50 border-green-300 text-green-800";
                  } else {
                    btnStyle = "opacity-50 border-slate-100 bg-slate-50";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    disabled={showFeedback}
                    className={`w-full text-left p-6 rounded-xl border-2 transition-all flex items-center justify-between font-medium text-lg ${btnStyle}`}
                  >
                    <span>{opt.text}</span>
                    {showFeedback && idx === selectedOption && (
                       opt.isCorrect ? <CheckCircle2 className="text-green-500 w-6 h-6 shrink-0" /> : <AlertTriangle className="text-red-500 w-6 h-6 shrink-0" />
                    )}
                  </button>
                )
              })}
            </div>

            <AnimatePresence>
              {showFeedback && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, marginTop: 0 }} 
                  animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
                  className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <div className={`p-6 border-l-8 ${SCENARIOS[currentScenario].options[selectedOption!].isCorrect ? 'border-green-500' : 'border-red-500'}`}>
                    <h4 className={`text-xl font-bold mb-2 ${SCENARIOS[currentScenario].options[selectedOption!].isCorrect ? 'text-green-700' : 'text-slate-900'}`}>
                      {SCENARIOS[currentScenario].options[selectedOption!].isCorrect ? 'Correct! (+25 XP)' : 'Not quite right.'}
                    </h4>
                    <p className="text-slate-700 text-lg mb-6">{SCENARIOS[currentScenario].options[selectedOption!].explanation}</p>
                    <button 
                      onClick={handleNext}
                      className="bg-slate-900 hover:bg-black text-white px-8 py-3 rounded-xl font-bold transition-colors inline-flex items-center gap-2"
                    >
                      {currentScenario < SCENARIOS.length - 1 ? 'Next Scenario' : 'Complete Module'} <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
