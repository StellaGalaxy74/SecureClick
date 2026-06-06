import React, { useState, useEffect } from 'react';
import { Mail, Target, Shield, Phone, FileWarning, AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TYPES = [
  { id: 'email', title: "Email Phishing", icon: Mail, desc: "Mass, untargeted emails meant to trick whoever clicks.", example: "A bulk email claiming your 'Netflix account' is suspended." },
  { id: 'spear', title: "Spear Phishing", icon: Target, desc: "Highly targeted. Attackers research you specifically.", example: "An email mentioning your actual manager's name and a recent project." },
  { id: 'whaling', title: "Whaling", icon: Shield, desc: "Going after 'big fish' (CEOs, CFOs) for high-value theft.", example: "A fake IRS subpoena sent specifically to the CEO." },
  { id: 'smishing', title: "Smishing (SMS)", icon: Phone, desc: "Phishing via text message. Plays on urgency.", example: "Fake UPS tracking text with a malicious link." },
  { id: 'vishing', title: "Vishing (Voice)", icon: AlertTriangle, desc: "Voice phishing over phone calls.", example: "Automated call saying your social security number is suspended." },
  { id: 'clone', title: "Clone Phishing", icon: FileWarning, desc: "A legitimate, previously delivered email is intercepted and resent with malicious links.", example: "An old invoice resent with the subject 'UPDATED - PLEASE READ'." },
];

export function BasicsModule({ onComplete }: { onComplete: () => void }) {
  const [flipped, setFlipped] = useState<string[]>([]);

  useEffect(() => {
    if (flipped.length === TYPES.length) {
      onComplete();
    }
  }, [flipped, onComplete]);

  const handleFlip = (id: string) => {
    if (!flipped.includes(id)) {
      setFlipped([...flipped, id]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 lg:p-12 w-full pb-24">
      <div className="mb-12">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-4 tracking-tight">Understanding Phishing</h2>
        <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100 flex flex-col md:flex-row gap-6 items-center shadow-sm">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0 shadow-inner">
             <AlertTriangle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-lg text-slate-800 leading-relaxed font-medium">
              Phishing is a cybercrime where attackers pose as legitimate organizations via email, text, or phone to lure targets into providing sensitive data. It relies on exploiting human psychology rather than software vulnerabilities.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8 flex justify-between items-end">
        <div>
          <h3 className="text-3xl font-display font-bold text-slate-900 mb-2">Vectors of Attack</h3>
          <p className="text-lg text-slate-600">Click on each attack type to reveal a real-world example. Read all to complete this section.</p>
        </div>
        <div className="hidden sm:block text-slate-500 font-medium bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
           {flipped.length} / {TYPES.length} Revealed
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {TYPES.map((type) => {
          const isFlipped = flipped.includes(type.id);
          
          return (
            <div 
              key={type.id} 
              className="relative h-64 perspective-[1000px] cursor-pointer group"
              onClick={() => handleFlip(type.id)}
            >
              <motion.div 
                className="w-full h-full relative transition-transform duration-500"
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
              >
                {/* Front */}
                <div 
                   className="absolute inset-0 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md hover:border-primary-200 transition-all"
                   style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors ${isFlipped ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-500 group-hover:bg-primary-50 group-hover:text-primary-500'}`}>
                    <type.icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{type.title}</h4>
                  <p className="text-slate-500 text-sm font-medium">Click to reveal example</p>
                </div>

                {/* Back */}
                <div 
                   className="absolute inset-0 bg-slate-900 text-white border border-slate-800 rounded-2xl p-6 flex flex-col justify-center shadow-xl"
                   style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                   <div className="absolute top-4 right-4 text-green-400">
                      <CheckCircle2 className="w-5 h-5" />
                   </div>
                   <h4 className="text-primary-300 font-bold mb-3 uppercase tracking-wider text-xs">{type.title}</h4>
                   <p className="text-slate-300 text-sm mb-4">{type.desc}</p>
                   <div className="bg-slate-800 p-3 rounded-lg border border-slate-700">
                     <span className="text-xs font-bold text-slate-400 block mb-1">Example:</span>
                     <span className="text-sm font-medium text-white">{type.example}</span>
                   </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
      
      {flipped.length === TYPES.length && (
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="mt-12 p-6 bg-green-50 border border-green-200 rounded-2xl text-center flex flex-col items-center shadow-sm"
         >
           <CheckCircle2 className="w-12 h-12 text-green-500 mb-3" />
           <h3 className="text-xl font-bold text-green-900 mb-1">Module Completed!</h3>
           <p className="text-green-800">You earned +50 XP and unlocked the next module.</p>
         </motion.div>
      )}
    </div>
  );
}
