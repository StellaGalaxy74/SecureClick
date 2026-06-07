import React, { useState, useEffect } from 'react';
import { Briefcase, AlertOctagon, TrendingDown, ArrowRight, ServerCrash, CreditCard, Mic, Lock, ShieldAlert } from 'lucide-react';

export function CasesModule({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= 4) onComplete();
  }, [step, onComplete]);

  return (
    <div className="max-w-5xl mx-auto p-6 lg:p-12 w-full pb-24">
      <div className="mb-12">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Real-World Case Studies</h2>
        <p className="text-xl text-slate-600">Examine major historical breaches caused by single phishing mistakes.</p>
      </div>

      <div className="space-y-12">
        {/* Case 1 */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col md:flex-row">
           <div className="bg-slate-900 text-white p-10 md:w-2/5 flex flex-col justify-between">
              <div>
                <ServerCrash className="w-12 h-12 text-red-400 mb-6" />
                <h3 className="text-3xl font-display font-bold mb-4">The Vendor Compromise</h3>
                <p className="text-slate-300 text-lg leading-relaxed">
                  In 2013, a major retailer was breached. Attackers didn't attack the retailer directly; they sent a phishing email to an HVAC contractor who had network access.
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-slate-800">
                <div className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Cost of Breach</div>
                <div className="text-4xl font-display font-bold text-red-500">$200M+</div>
              </div>
           </div>
           <div className="p-10 md:w-3/5 bg-slate-50 flex flex-col justify-center">
              <h4 className="font-bold text-slate-900 mb-6 text-xl">Attack Timeline</h4>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:ml-[22px] md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                 <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                   <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-200 text-slate-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm">1</div>
                   <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm ml-4 md:ml-0 md:mr-10 md:group-odd:mr-0 md:group-odd:ml-10">
                     <p className="text-slate-700 font-medium">Malicious PDF sent to HVAC vendor</p>
                   </div>
                 </div>
                 <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                   <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-200 text-slate-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm">2</div>
                   <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm ml-4 md:ml-0 md:mr-10 md:group-odd:mr-0 md:group-odd:ml-10">
                     <p className="text-slate-700 font-medium">Vendor credentials stolen & used on internal network</p>
                   </div>
                 </div>
                 <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                   <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-200 text-slate-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm">3</div>
                   <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm ml-4 md:ml-0 md:mr-10 md:group-odd:mr-0 md:group-odd:ml-10">
                     <p className="text-slate-700 font-medium">40M credit cards compromised</p>
                   </div>
                 </div>
              </div>
              {step === 0 && (
                 <button onClick={() => setStep(1)} className="mt-8 bg-slate-900 text-white px-6 py-3 rounded-lg font-bold self-start hover:bg-black transition-colors">Review Case 2 &rarr;</button>
              )}
           </div>
        </div>

        {/* Case 2 */}
        {step >= 1 && (
           <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col md:flex-row animate-in fade-in slide-in-from-bottom-8 duration-700">
             <div className="p-10 md:w-3/5 bg-slate-50 flex flex-col justify-center order-2 md:order-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div className="bg-white p-5 rounded-2xl border border-slate-200">
                      <div className="bg-blue-100 w-10 h-10 rounded-lg flex flex-col items-center justify-center text-blue-600 mb-3"><Briefcase className="w-5 h-5"/></div>
                      <h4 className="font-bold text-slate-900">Target</h4>
                      <p className="text-slate-500 text-sm">Finance Department</p>
                   </div>
                   <div className="bg-white p-5 rounded-2xl border border-slate-200">
                      <div className="bg-amber-100 w-10 h-10 rounded-lg flex flex-col items-center justify-center text-amber-600 mb-3"><TrendingDown className="w-5 h-5"/></div>
                      <h4 className="font-bold text-slate-900">Technique</h4>
                      <p className="text-slate-500 text-sm">BEC (Business Email Compromise)</p>
                   </div>
                </div>
                <p className="text-lg text-slate-700 mt-8 leading-relaxed font-medium">
                  Attackers monitored the CEO's inbox for weeks after stealing credentials via phishing. While the CEO was traveling, they sent a perfectly formatted email to the CFO requesting an immediate $39.1M wire transfer for an 'acquisition'.
                </p>
                {step === 1 && (
                   <button onClick={() => setStep(2)} className="mt-8 bg-slate-900 text-white px-6 py-3 rounded-lg font-bold self-start hover:bg-black transition-colors">Review Case 3 &rarr;</button>
                )}
             </div>
             <div className="bg-slate-900 text-white p-10 md:w-2/5 flex flex-col justify-between order-1 md:order-2">
                <div>
                  <CreditCard className="w-12 h-12 text-blue-400 mb-6" />
                  <h3 className="text-3xl font-display font-bold mb-4">The CEO Fraud</h3>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    A European aerospace company fired its CEO after falling for a sophisticated wire transfer scam.
                  </p>
                </div>
                <div className="mt-8 pt-8 border-t border-slate-800">
                  <div className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Cost of Breach</div>
                  <div className="text-4xl font-display font-bold text-blue-400">$39.1M</div>
                </div>
             </div>
          </div>
        )}

        {/* Case 3 */}
        {step >= 2 && (
           <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col md:flex-row animate-in fade-in slide-in-from-bottom-8 duration-700">
             <div className="bg-slate-900 text-white p-10 md:w-2/5 flex flex-col justify-between">
                <div>
                  <Mic className="w-12 h-12 text-purple-400 mb-6" />
                  <h3 className="text-3xl font-display font-bold mb-4">The Deepfake Voice</h3>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    A UK-based energy provider's CEO thought he was speaking to his boss on the phone, leading to a massive unauthorized wire transfer.
                  </p>
                </div>
                <div className="mt-8 pt-8 border-t border-slate-800">
                  <div className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Cost of Breach</div>
                  <div className="text-4xl font-display font-bold text-purple-400">$243,000</div>
                </div>
             </div>
             <div className="p-10 md:w-3/5 bg-slate-50 flex flex-col justify-center">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div className="bg-white p-5 rounded-2xl border border-slate-200">
                      <div className="bg-purple-100 w-10 h-10 rounded-lg flex flex-col items-center justify-center text-purple-600 mb-3"><AlertOctagon className="w-5 h-5"/></div>
                      <h4 className="font-bold text-slate-900">Target</h4>
                      <p className="text-slate-500 text-sm">Managing Director</p>
                   </div>
                   <div className="bg-white p-5 rounded-2xl border border-slate-200">
                      <div className="bg-slate-100 w-10 h-10 rounded-lg flex flex-col items-center justify-center text-slate-600 mb-3"><Briefcase className="w-5 h-5"/></div>
                      <h4 className="font-bold text-slate-900">Technique</h4>
                      <p className="text-slate-500 text-sm">AI Voice Cloning (Vishing)</p>
                   </div>
                </div>
                <p className="text-lg text-slate-700 mt-8 leading-relaxed font-medium">
                  Attackers used AI-based voice-generating software to mimic the German parent company CEO's voice. They demanded an urgent transfer within an hour, exploiting authority and urgency. The artificial intelligence accurately captured the CEO's slight accent and tone.
                </p>
                {step === 2 && (
                   <button onClick={() => setStep(3)} className="mt-8 bg-slate-900 text-white px-6 py-3 rounded-lg font-bold self-start hover:bg-black transition-colors">Review Case 4 &rarr;</button>
                )}
             </div>
          </div>
        )}

        {/* Case 4 */}
        {step >= 3 && (
           <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col md:flex-row animate-in fade-in slide-in-from-bottom-8 duration-700">
             <div className="p-10 md:w-3/5 bg-slate-50 flex flex-col justify-center order-2 md:order-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div className="bg-white p-5 rounded-2xl border border-slate-200">
                      <div className="bg-amber-100 w-10 h-10 rounded-lg flex flex-col items-center justify-center text-amber-600 mb-3"><ShieldAlert className="w-5 h-5"/></div>
                      <h4 className="font-bold text-slate-900">Target</h4>
                      <p className="text-slate-500 text-sm">City Government Employees</p>
                   </div>
                   <div className="bg-white p-5 rounded-2xl border border-slate-200">
                      <div className="bg-red-100 w-10 h-10 rounded-lg flex flex-col items-center justify-center text-red-600 mb-3"><Lock className="w-5 h-5"/></div>
                      <h4 className="font-bold text-slate-900">Technique</h4>
                      <p className="text-slate-500 text-sm">Spear Phishing & Ransomware</p>
                   </div>
                </div>
                <p className="text-lg text-slate-700 mt-8 leading-relaxed font-medium">
                  A municipal employee clicked on a malicious link in an email appearing to be an invoice. The link installed ransomware which encrypted the city's servers. They were forced to halt real estate purchases and close public services for weeks. 
                </p>
                {step === 3 && (
                   <button onClick={() => setStep(4)} className="mt-8 bg-green-600 text-white px-6 py-3 rounded-lg font-bold self-start hover:bg-green-700 transition-colors">Complete Cases</button>
                )}
             </div>
             <div className="bg-slate-900 text-white p-10 md:w-2/5 flex flex-col justify-between order-1 md:order-2">
                <div>
                  <AlertOctagon className="w-12 h-12 text-amber-400 mb-6" />
                  <h3 className="text-3xl font-display font-bold mb-4">The City Ransom</h3>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    A major US city government was crippled when a single employee opened a weaponized attachment.
                  </p>
                </div>
                <div className="mt-8 pt-8 border-t border-slate-800">
                  <div className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">Cost of Recovery</div>
                  <div className="text-4xl font-display font-bold text-amber-400">$18M+</div>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
