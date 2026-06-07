import React, { useState } from 'react';
import { Mail, AlertCircle, CheckCircle } from 'lucide-react';

export function SpotThePhish({ onFind, onComplete }: { onFind?: (xp: number) => void, onComplete?: () => void }) {
  const [foundFlags, setFoundFlags] = useState<number[]>([]);
  const [showKey, setShowKey] = useState(false);

  const flags = [
    { id: 1, pos: "top-[10%] left-[25%]", text: "Fake Sender Address: Looks like PayPal but is generic (support@pay-pal-help-center.com)", w: 'w-64' },
    { id: 2, pos: "top-[18%] left-[10%]", text: "Generic Greeting: 'Dear Customer' instead of your actual name", w: 'w-48' },
    { id: 3, pos: "top-[30%] left-[20%]", text: "Urgency: Threatens account suspension within 24 hours", w: 'w-64' },
    { id: 4, pos: "top-[40%] left-[40%]", text: "Suspicious Link: Hover over shows fake domain (bit.ly/xyz123)", w: 'w-64' },
    { id: 5, pos: "top-[55%] left-[10%]", text: "Grammar Mistake: 'Kindly verify yours identity to avoidance locking.'", w: 'w-72' },
    { id: 6, pos: "top-[85%] left-[10%]", text: "Attachment: Unnecessary PDF attachment for an account update", w: 'w-64' },
    { id: 7, pos: "top-[25%] left-[10%]", text: "Unexpected request: Asking to verify info out of the blue", w: 'w-64' },
    { id: 8, pos: "top-[65%] left-[10%]", text: "Vague signature: Just 'Security Team', missing standard company footers", w: 'w-64' },
    { id: 9, pos: "top-[15%] right-[10%]", text: "Missing branding: Logo is slightly malformed or low resolution", w: 'w-64' },
    { id: 10, pos: "top-[5%] right-[10%]", text: "To field: Undisclosed recipients or multiple unrelated addresses", w: 'w-80' },
  ];

  const handleSpot = (id: number) => {
    if (!foundFlags.includes(id)) {
      const newFlags = [...foundFlags, id];
      setFoundFlags(newFlags);
      if (onFind && !showKey) onFind(10);
      if (newFlags.length === flags.length && onComplete) onComplete();
    }
  };

  return (
    <div className="h-full flex flex-col p-10 bg-slate-50">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Spot the Red Flags</h2>
          <p className="text-slate-600">Click on the suspicious elements in this email. There are 10 red flags to find.</p>
        </div>
        <div className="text-right">
          <div className="font-mono text-xl font-bold text-primary-600 mb-2">{foundFlags.length} / 10 Found</div>
          <button 
            onClick={() => {
              if (showKey) setFoundFlags([]);
              else setFoundFlags(flags.map(f => f.id));
              setShowKey(!showKey);
            }}
            className="text-sm px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg font-medium transition-colors"
          >
            {showKey ? 'Reset Activity' : 'Show Answer Key'}
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-8">
        {/* Email Mockup Container */}
        <div className="w-2/3 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden flex flex-col relative">
          
          {/* Header */}
          <div className="bg-slate-100 p-4 border-b border-slate-200 flex flex-col gap-2">
            <div className="flex gap-2 items-center relative">
              <span className="text-slate-500 text-sm font-medium w-12">From:</span>
              <span className="font-semibold text-slate-900">PayPal Support</span>
              {/* Flag 1 */}
              <button onClick={() => handleSpot(1)} className="text-blue-500 font-mono text-sm ml-2 cursor-pointer hover:bg-yellow-100 rounded px-1 transition-colors relative z-10">&lt;security-alert@pay-pal-help-center.com&gt;</button>
              {(foundFlags.includes(1) || showKey) && <div className="absolute -inset-1 border-2 border-red-500 rounded z-0 pointer-events-none animate-pulse"></div>}
            </div>
            <div className="flex gap-2 items-center relative">
              <span className="text-slate-500 text-sm font-medium w-12">To:</span>
              {/* Flag 10 */}
              <button onClick={() => handleSpot(10)} className="text-slate-700 text-sm cursor-pointer hover:bg-yellow-100 rounded px-1 relative z-10">undisclosed-recipients:;</button>
              {(foundFlags.includes(10) || showKey) && <div className="absolute -inset-1 border-2 border-red-500 rounded z-0 pointer-events-none"></div>}
            </div>
            <div className="flex gap-2 items-center">
              <span className="text-slate-500 text-sm font-medium w-12">Date:</span>
              <span className="text-slate-700 text-sm">Today, 2:14 PM</span>
            </div>
            <div className="flex gap-2 justify-between items-start mt-2">
               <div className="flex gap-2 items-center w-full">
                  <span className="text-slate-500 text-sm font-medium w-12">Subj:</span>
                  {/* Flag 3 implicitly part of subject too but let's map it below */}
                  <span className="font-bold text-slate-900">URGENT: Your account will be suspended in 24 hours</span>
               </div>
               {/* Flag 9 */}
               <button onClick={() => handleSpot(9)} className="shrink-0 cursor-pointer hover:opacity-80 relative z-10">
                  <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white italic font-serif">P P</div>
               </button>
               {(foundFlags.includes(9) || showKey) && <div className="absolute top-16 right-4 w-12 h-12 border-2 border-red-500 rounded-full z-0 pointer-events-none"></div>}
            </div>
          </div>

          {/* Body */}
          <div className="p-8 flex-1 text-slate-800 text-base leading-relaxed relative font-sans">
             {/* Flag 2 */}
            <div className="mb-6 relative inline-block">
               <button onClick={() => handleSpot(2)} className="cursor-pointer hover:bg-yellow-100 rounded px-1 -mx-1 relative z-10">Dear Customer,</button>
               {(foundFlags.includes(2) || showKey) && <div className="absolute -inset-1 border-2 border-red-500 rounded z-0 pointer-events-none"></div>}
            </div>

            {/* Flag 7 */}
            <div className="mb-6 relative">
              <button onClick={() => handleSpot(7)} className="cursor-pointer hover:bg-yellow-100 rounded px-1 -mx-1 text-left relative z-10">We noticed suspicious activity on your account. To protect your funds, we have temporarily limited your access features.</button>
              {(foundFlags.includes(7) || showKey) && <div className="absolute -inset-1 border-2 border-red-500 rounded z-0 pointer-events-none"></div>}
            </div>

            {/* Flag 3 (Urgency) */}
             <div className="mb-6 relative">
              <button onClick={() => handleSpot(3)} className="cursor-pointer hover:bg-yellow-100 rounded px-1 -mx-1 font-bold text-red-600 relative z-10">You must verify your identity within 24 hours or your account will be permanently suspended.</button>
              {(foundFlags.includes(3) || showKey) && <div className="absolute -inset-1 border-2 border-red-500 rounded z-0 pointer-events-none"></div>}
            </div>

            {/* Flag 4 */}
            <div className="mb-8 relative inline-block">
               <button onClick={() => handleSpot(4)} className="inline-block bg-blue-600 text-white px-6 py-3 rounded font-medium hover:bg-blue-700 relative z-10 group cursor-help">
                  Verify Account Now
                  <span className="hidden group-hover:block absolute top-full mt-2 left-0 bg-slate-900 text-white text-xs p-2 rounded whitespace-nowrap z-50 pointer-events-none shadow-lg">http://bit.ly/secure-auth-xyz</span>
               </button>
               {(foundFlags.includes(4) || showKey) && <div className="absolute -inset-2 border-2 border-red-500 rounded z-0 pointer-events-none"></div>}
            </div>

            {/* Flag 5 */}
            <div className="mb-8 relative">
               <button onClick={() => handleSpot(5)} className="cursor-pointer hover:bg-yellow-100 rounded px-1 -mx-1 relative z-10">Kindly verify yours identity to avoidance locking.</button>
               {(foundFlags.includes(5) || showKey) && <div className="absolute -inset-1 border-2 border-red-500 rounded z-0 pointer-events-none"></div>}
            </div>

            {/* Flag 8 */}
            <div className="mb-8 text-slate-600 relative inline-block">
               Thank you,<br/>
               <button onClick={() => handleSpot(8)} className="cursor-pointer hover:bg-yellow-100 rounded px-1 -mx-1 mt-1 relative z-10">The Security Team</button>
               {(foundFlags.includes(8) || showKey) && <div className="absolute -inset-1 border-2 border-red-500 rounded z-0 pointer-events-none"></div>}
            </div>

             {/* Flag 6 */}
            <div className="mt-auto pt-6 border-t border-slate-200 relative w-64">
               <button onClick={() => handleSpot(6)} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded hover:bg-slate-100 cursor-pointer w-full relative z-10">
                  <div className="w-8 h-8 bg-red-100 text-red-600 rounded flex items-center justify-center font-bold text-xs">PDF</div>
                  <div className="text-sm font-medium text-left">
                     Account_Update_Form.pdf
                     <div className="text-xs text-slate-500">142 KB</div>
                  </div>
               </button>
               {(foundFlags.includes(6) || showKey) && <div className="absolute -inset-1 border-2 border-red-500 rounded z-0 pointer-events-none"></div>}
            </div>
          </div>
        </div>

        {/* Legend / Feedback panel */}
        <div className="w-1/3 bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-y-auto">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" /> Discovered Threats
          </h3>
          {foundFlags.length === 0 ? (
            <p className="text-slate-500 text-center py-10 italic">Click suspicious areas in the email to identify red flags.</p>
          ) : (
            <div className="space-y-4">
              {flags.map(f => {
                const found = foundFlags.includes(f.id);
                if (!found && !showKey) return null;
                
                return (
                  <div key={f.id} className={`p-4 rounded-lg border ${found ? 'bg-red-50 border-red-200' : 'bg-slate-50 border-slate-200 opacity-60'}`}>
                    <div className="flex items-start gap-3">
                       {found ? <CheckCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" /> : <div className="w-5 h-5 rounded-full border-2 border-slate-300 shrink-0 mt-0.5" />}
                       <p className={`text-sm ${found ? 'text-red-900 font-medium' : 'text-slate-500'}`}>{f.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
