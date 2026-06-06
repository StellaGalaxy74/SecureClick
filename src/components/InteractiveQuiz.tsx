import React, { useState } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, ArrowRight } from 'lucide-react';

interface Question {
  scenario: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export function InteractiveQuiz({ questions, title = "Interactive Quiz", onCorrect, onComplete }: { questions: Question[], title?: string, onCorrect?: (xp: number) => void, onComplete?: () => void }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === questions[currentQ].correctAnswer) {
      setScore(s => s + 1);
      if (onCorrect) onCorrect(25);
    }
    
    // Check completion
    if (currentQ === questions.length - 1 && onComplete) {
       setTimeout(() => onComplete(), 500); // Trigger complete after short delay
    }
  };

  const nextQ = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setShowResult(false);
    }
  };

  const q = questions[currentQ];

  return (
    <div className="h-full flex flex-col p-10 bg-white">
      <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl mb-8 border border-slate-100">
        <h2 className="text-2xl font-display font-semibold text-primary-900">{title}</h2>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm font-medium bg-white px-3 py-1 rounded-full border border-slate-200">Score: {score}/{questions.length}</span>
          <span className="text-sm text-slate-500 font-medium tracking-wide uppercase">Question {currentQ + 1} of {questions.length}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <div className="bg-blue-50 text-blue-900 p-6 rounded-2xl mb-8 shadow-sm">
          <h3 className="text-lg font-medium leading-relaxed">{q.scenario}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {q.options.map((opt, idx) => {
            let btnClass = "border-slate-200 hover:border-primary-400 hover:bg-slate-50 text-slate-700";
            let icon = null;

            if (showResult) {
              if (idx === q.correctAnswer) {
                btnClass = "border-green-500 bg-green-50 text-green-900 ring-2 ring-green-500/20";
                icon = <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />;
              } else if (idx === selected) {
                btnClass = "border-red-300 bg-red-50 text-red-900";
                icon = <XCircle className="w-5 h-5 text-red-500 shrink-0" />;
              } else {
                btnClass = "border-slate-100 opacity-50";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={showResult}
                className={`text-left p-5 rounded-xl border-2 transition-all flex items-start gap-4 ${btnClass}`}
              >
                <div className="flex-1 font-medium">{opt}</div>
                {icon}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div className="mt-8 p-6 rounded-2xl bg-slate-50 border border-slate-200 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-start gap-4">
              <AlertTriangle className={`w-6 h-6 shrink-0 ${selected === q.correctAnswer ? 'text-green-500' : 'text-amber-500'}`} />
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">
                  {selected === q.correctAnswer ? 'Correct!' : 'Not quite.'}
                </h4>
                <p className="text-slate-700 text-sm leading-relaxed">{q.explanation}</p>
              </div>
            </div>
            {currentQ < questions.length - 1 ? (
              <button 
                onClick={nextQ}
                className="mt-6 flex items-center gap-2 bg-slate-900 hover:bg-black text-white px-6 py-2.5 rounded-lg font-medium transition-colors ml-auto"
              >
                Next Question <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
               <div className="mt-6 text-right font-display font-medium text-lg text-primary-600">
                  Quiz Complete! Final Score: {Math.round((score / questions.length) * 100)}%
               </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
