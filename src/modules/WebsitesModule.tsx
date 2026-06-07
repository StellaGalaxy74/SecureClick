import React, { useEffect } from 'react';
import { Shield, AlertTriangle, ExternalLink } from 'lucide-react';

export function WebsitesModule({ onComplete }: { onComplete: () => void }) {
  
  useEffect(() => {
    // Auto complete when viewed
    const timer = setTimeout(() => {
      onComplete();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="max-w-5xl mx-auto p-6 lg:p-12 w-full pb-24">
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-6">Deconstructing Fake URLs</h2>
        <p className="text-xl text-slate-600">Attackers manipulate domains to deceive your eyes. Always read URLs carefully. To verify a domain, find the `.com` or `.net`, then read strictly leftwards to the next slash or dot.</p>
      </div>

      <div className="flex flex-col gap-10">
         {/* Real URL */}
         <div className="bg-white border-2 border-green-200 rounded-3xl p-8 shadow-lg shadow-green-900/5 relative overflow-hidden">
           <div className="absolute top-0 right-0 px-6 py-2 bg-green-500 text-white font-bold tracking-widest uppercase text-sm rounded-bl-3xl">Legitimate</div>
           <div className="flex items-start gap-6">
              <div className="bg-green-100 text-green-600 p-4 rounded-full mt-1 shrink-0"><Shield className="w-8 h-8" /></div>
              <div>
                 <h3 className="text-2xl font-bold text-slate-900 mb-4">Microsoft Login</h3>
                 <div className="font-mono text-xl md:text-2xl break-all bg-green-50 p-6 rounded-2xl border border-green-200 mb-6 flex flex-wrap shadow-inner text-slate-500">
                    <span>https://</span>
                    <span>login.</span>
                    <span className="text-green-700 font-bold border-b-4 border-green-600 mx-1">microsoft.com</span>
                    <span>/en-us/login</span>
                 </div>
                 <p className="text-lg text-slate-700 font-medium bg-white border border-slate-200 p-4 rounded-xl leading-relaxed">
                   The root domain is <strong>microsoft.com</strong>. `login.` is just a legitimate subdomain.
                 </p>
              </div>
           </div>
         </div>

         {/* Fake URL 1 */}
         <div className="bg-white border-2 border-red-200 rounded-3xl p-8 shadow-lg shadow-red-900/5 relative overflow-hidden">
           <div className="absolute top-0 right-0 px-6 py-2 bg-red-500 text-white font-bold tracking-widest uppercase text-sm rounded-bl-3xl">Malicious Subdomain</div>
           <div className="flex items-start gap-6">
              <div className="bg-red-100 text-red-600 p-4 rounded-full mt-1 shrink-0"><AlertTriangle className="w-8 h-8" /></div>
              <div>
                 <h3 className="text-2xl font-bold text-slate-900 mb-4">Deceptive Microsoft Phish</h3>
                 <div className="font-mono text-xl md:text-2xl break-all bg-red-50 p-6 rounded-2xl border border-red-200 mb-6 flex flex-wrap shadow-inner text-slate-500">
                    <span>https://</span>
                    <span className="text-slate-800">login-microsoft.</span>
                    <span className="text-red-700 font-bold border-b-4 border-red-600 relative mx-1">
                      auth-sys.com
                    </span>
                    <span>/</span>
                 </div>
                 <p className="text-lg text-slate-700 font-medium bg-white border border-slate-200 p-4 rounded-xl leading-relaxed">
                   The root domain is <strong>auth-sys.com</strong>. The attacker cleverly put `login-microsoft` as a subdomain to trick anyone skimming left-to-right.
                 </p>
              </div>
           </div>
         </div>

         {/* Fake URL 2 */}
         <div className="bg-white border-2 border-amber-200 rounded-3xl p-8 shadow-lg shadow-amber-900/5 relative overflow-hidden">
           <div className="absolute top-0 right-0 px-6 py-2 bg-amber-500 text-white font-bold tracking-widest uppercase text-sm rounded-bl-3xl">Typosquatting</div>
           <div className="flex items-start gap-6">
              <div className="bg-amber-100 text-amber-600 p-4 rounded-full mt-1 shrink-0"><AlertTriangle className="w-8 h-8" /></div>
              <div>
                 <h3 className="text-2xl font-bold text-slate-900 mb-4">Visual Mimicry</h3>
                 <div className="font-mono text-xl md:text-2xl break-all bg-amber-50 p-6 rounded-2xl border border-amber-200 mb-6 flex flex-wrap shadow-inner text-slate-500">
                    <span>https://</span>
                    <span>www.</span>
                    <span className="text-amber-700 font-bold border-b-4 border-amber-600 relative mx-1">
                      micros0ft.com
                      <div className="absolute -bottom-2 left-[6ch] w-4 h-1 bg-amber-500 animate-pulse rounded-full"></div>
                    </span>
                    <span>/login</span>
                 </div>
                 <p className="text-lg text-slate-700 font-medium bg-white border border-slate-200 p-4 rounded-xl leading-relaxed">
                   Notice the number `0` replacing the letter `o`. In many fonts, this is barely noticeable.
                 </p>
              </div>
           </div>
         </div>
      </div>
    </div>
  );
}
