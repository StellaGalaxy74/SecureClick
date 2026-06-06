import React from 'react';
import { InteractiveQuiz } from '../components/InteractiveQuiz';
import { SpotThePhish } from '../components/SpotThePhish';
import { CertificateSlide } from '../components/CertificateSlide';
import { Shield, AlertTriangle, EyeOff, Key, Phone, CheckCircle, FileWarning, Eye, Target, Link, Mail, ArrowRight } from 'lucide-react';

export const slides = [
  // Slide 1: Title Slide
  {
    title: "Title Slide",
    speakerNotes: "Welcome everyone to today's training. Cybersecurity is a shared responsibility, and today we focus on the most common threat: Phishing. Please hold questions until the end Q&A session.",
    visualSuggestion: "A bold, dark blue background with an abstract shield graphic or lock icon. Large, clean typography.",
    component: () => (
      <div className="h-full flex flex-col items-center justify-center p-6 sm:p-8 lg:p-12 overflow-y-auto bg-gradient-to-br from-slate-900 to-primary-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center pointer-events-none">
          <Shield className="w-96 h-96" />
        </div>
        <div className="relative z-10 flex flex-col items-center gap-6 max-w-4xl">
          <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 mb-4">
             <Shield className="w-16 h-16 text-primary-400" />
          </div>
          <h1 className="text-5xl lg:text-7xl font-display font-bold tracking-tight leading-tight">
            Phishing Awareness Training
          </h1>
          <h2 className="text-2xl lg:text-3xl font-light text-primary-200 mt-4">
            Recognize, Prevent, and Respond to Cyber Threats
          </h2>
          <div className="mt-16 w-16 h-1 bg-primary-500 rounded-full"></div>
          <p className="mt-8 text-lg text-primary-100 font-medium">Presented by: Corporate Security Training Team</p>
        </div>
      </div>
    )
  },

  // Slide 2: Learning Objectives
  {
    title: "Learning Objectives",
    speakerNotes: "By the end of this session, you will be equipped with the knowledge to defend yourself and our organization against social engineering attacks. We will cover the mechanics of an attack and practical defense strategies.",
    visualSuggestion: "Clean, light background with a bulleted list using custom checkmark icons.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-white">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-12 flex items-center gap-4">
          <Target className="text-primary-600 w-10 h-10" /> Learning Objectives
        </h2>
        <div className="flex-1 flex items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mx-auto">
            {[
              "Understand what phishing is and why it works",
              "Identify different phishing techniques (Spear, Whaling, SMiShing)",
              "Recognize social engineering tactics in daily communications",
              "Spot the common red flags in fake emails and websites",
              "Implement safe online practices to protect credentials",
              "Know the exact steps for reporting security incidents"
            ].map((obj, i) => (
              <div key={i} className="flex items-start gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-primary-200 hover:shadow-md transition-all">
                <CheckCircle className="w-8 h-8 text-primary-600 shrink-0" />
                <p className="text-xl text-slate-800 font-medium leading-relaxed">{obj}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  },

  // Slide 3: What is Phishing?
  {
    title: "What is Phishing?",
    speakerNotes: "Phishing is essentially digital con artistry. Attackers don't break into our systems; they trick us into opening the door for them. Statistics show it remains the #1 initial action in data breaches globally.",
    visualSuggestion: "A definition block accompanied by a diagram showing an attacker casting a 'bait' to an unsuspecting user, with relevant statistics highlighted.",
    component: () => (
      <div className="h-full flex gap-12 p-12 bg-white">
        <div className="w-1/2 flex flex-col justify-center gap-8">
          <h2 className="text-4xl font-display font-bold text-slate-900">What is Phishing?</h2>
          
          <div className="p-6 bg-primary-50 rounded-2xl border-l-4 border-primary-600">
            <p className="text-xl text-slate-800 leading-relaxed font-medium">
              A cybercrime where attackers pose as legitimate organizations or individuals via email, text, or phone to lure targets into providing sensitive data, such as credentials or banking details.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-800">Why it's dangerous:</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-lg text-slate-700">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div> Bypasses traditional security filters (firewalls, antivirus).
              </li>
              <li className="flex items-center gap-3 text-lg text-slate-700">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div> Exploits human trust, not technical vulnerabilities.
              </li>
              <li className="flex items-center gap-3 text-lg text-slate-700">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div> Leads to identity theft, financial loss, and corporate breaches.
              </li>
            </ul>
          </div>
        </div>

        <div className="w-1/2 flex items-center justify-center p-8">
           <div className="w-full h-full bg-slate-900 rounded-3xl p-10 flex flex-col justify-between text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-20">
                  <AlertTriangle className="w-32 h-32" />
               </div>
               <h3 className="text-2xl font-display font-semibold text-primary-300">The Threat Landscape</h3>
               
               <div className="space-y-8 relative z-10">
                  <div>
                    <div className="text-6xl font-bold text-white mb-2">90%</div>
                    <p className="text-lg text-slate-300">of cyberattacks begin with a phishing email.</p>
                  </div>
                  <div className="h-px bg-slate-700"></div>
                  <div>
                    <div className="text-5xl font-bold text-primary-400 mb-2">$4.45M</div>
                    <p className="text-lg text-slate-300">average global cost of a data breach.</p>
                  </div>
               </div>
           </div>
        </div>
      </div>
    )
  },

  // Slide 4: Types of Phishing Attacks
  {
    title: "Types of Phishing Attacks",
    speakerNotes: "Phishing isn't just generic emails anymore. Attackers target specific platforms and individuals. Whaling goes after executives, while Smishing uses text messages.",
    visualSuggestion: "A visually appealing comparison table or a grid of cards detailing the different methodologies.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-white">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Ecosystem of Phishing</h2>
        
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Email Phishing", icon: Mail, desc: "Mass, untargeted emails sent to thousands. 'Spray and pray' approach.", example: "Fake Netflix bill" },
            { title: "Spear Phishing", icon: Target, desc: "Highly targeted. Attackers research you specifically before sending.", example: "Email naming your specific manager" },
            { title: "Whaling", icon: Shield, desc: "Going after 'big fish' like CEOs or CFOs to authorize large wire transfers.", example: "Fake subpoena to CEO" },
            { title: "Smishing (SMS)", icon: Phone, desc: "Phishing via text message. Often plays on urgency of package deliveries.", example: "Fake UPS delivery text" },
            { title: "Vishing (Voice)", icon: AlertTriangle, desc: "Voice phishing. Attackers call pretending to be tech support or the IRS.", example: "Fake Microsoft Tech Support call" },
            { title: "Clone Phishing", icon: FileWarning, desc: "Taking a legitimate email you received previously and resending it with a malicious link.", example: "Resent invoice labeled 'UPDATED'" },
          ].map((type, i) => (
            <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col gap-4">
              <div className="w-12 h-12 bg-primary-100 text-primary-700 rounded-xl flex items-center justify-center">
                <type.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{type.title}</h3>
              <p className="text-slate-600 flex-1">{type.desc}</p>
              <div className="bg-white p-3 rounded-lg border border-slate-200 text-sm">
                <span className="font-semibold text-slate-700">Example:</span> <span className="text-slate-600">{type.example}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  },

  // Slide 5: How Social Engineering Works
  {
    title: "How Social Engineering Works",
    speakerNotes: "Attackers hack human psychology, not systems. They invoke strong emotions like fear or urgency so that you react quickly instead of thinking critically.",
    visualSuggestion: "A diagram showing the human brain being influenced by external triggers (fear, trust, urgency).",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-slate-900 text-white">
        <h2 className="text-4xl font-display font-bold text-white mb-2">Social Engineering</h2>
        <p className="text-xl text-slate-400 mb-10">The art of manipulating human psychology.</p>
        
        <div className="flex-1 flex gap-12">
           <div className="w-1/2 flex flex-col justify-center">
             <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-xl">
               <h3 className="text-2xl font-semibold mb-8 text-primary-400">The 4 Primary Triggers</h3>
               <div className="space-y-6">
                 <div className="flex items-start gap-4">
                    <div className="bg-red-500/20 text-red-400 p-3 rounded-lg"><AlertTriangle className="w-6 h-6" /></div>
                    <div>
                      <h4 className="text-xl font-bold">Fear / Urgency</h4>
                      <p className="text-slate-300 mt-1">"Your account will be deleted in 2 hours." (Forces rushed decisions)</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <div className="bg-blue-500/20 text-blue-400 p-3 rounded-lg"><Shield className="w-6 h-6" /></div>
                    <div>
                      <h4 className="text-xl font-bold">Authority</h4>
                      <p className="text-slate-300 mt-1">"This is the CEO. I need you to buy gift cards immediately." (Exploits obedience)</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <div className="bg-amber-500/20 text-amber-400 p-3 rounded-lg"><Eye className="w-6 h-6" /></div>
                    <div>
                      <h4 className="text-xl font-bold">Curiosity</h4>
                      <p className="text-slate-300 mt-1">"Attached is the upcoming restructuring salary list." (Drives clicks out of interest)</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <div className="bg-emerald-500/20 text-emerald-400 p-3 rounded-lg"><CheckCircle className="w-6 h-6" /></div>
                    <div>
                      <h4 className="text-xl font-bold">Trust</h4>
                      <p className="text-slate-300 mt-1">Exploiting logos (Microsoft, Netflix) or compromised friend accounts.</p>
                    </div>
                 </div>
               </div>
             </div>
           </div>

           <div className="w-1/2 flex items-center justify-center p-8">
              {/* Simplified Attack Flow Diagram */}
              <div className="flex flex-col items-center gap-6 w-full max-w-sm">
                <div className="bg-slate-800 w-full p-6 text-center rounded-xl border border-slate-700 font-semibold shadow-lg">1. Information Gathering (Social Media, LinkedIn)</div>
                <div className="w-1 h-8 bg-primary-500 rounded-full animate-pulse"></div>
                <div className="bg-primary-900 w-full p-6 text-center rounded-xl border border-primary-700 font-semibold shadow-lg shadow-primary-900/50 text-white">2. Develop Relationship / Hook (Create Fake Urgency)</div>
                <div className="w-1 h-8 bg-red-500 rounded-full animate-pulse"></div>
                <div className="bg-red-900/50 w-full p-6 text-center rounded-xl border border-red-700 font-semibold shadow-lg text-white">3. Exploitation (Extract Credentials or Money)</div>
                <div className="w-1 h-8 bg-slate-700 rounded-full"></div>
                <div className="bg-slate-800 w-full p-4 text-center text-sm rounded-xl border border-slate-700 text-slate-400">4. Execution & Exit</div>
              </div>
           </div>
        </div>
      </div>
    )
  },

  // Slide 6 & 7 combined conceptually into the Spot The Phish Interactive slide later, but we need the informational ones first.
  {
    title: "Anatomy of a Phishing Email",
    speakerNotes: "Every phishing email has 'tells' — signs that it is not legitimate. Identifying these protects you.",
    visualSuggestion: "A large list of the 6 canonical tells.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-white">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-10">Anatomy of a Phishing Attack</h2>
        
        <div className="flex-1 grid grid-cols-2 gap-x-12 gap-y-8">
           {[
             { title: "Mismatched Sender Address", desc: "The 'From' name might say 'Apple Support', but the email address is 'security@apple-auth-update.net'." },
             { title: "Suspicious Links", desc: "The display text says 'www.bank.com' but hovering reveals an IP address or strange URL." },
             { title: "Generic Greetings", desc: "Legitimate companies usually use your name. Scammers often use 'Dear Customer' or 'Dear Member'." },
             { title: "Urgent or Threatening Language", desc: "'Your account will be suspended within 24 hours if you don't respond.'" },
             { title: "Poor Spelling and Grammar", desc: "Professional companies have copy editors. Phishing emails often originate overseas and contain odd phrasing." },
             { title: "Unexpected Attachments", desc: "Invoices, receipts, or shipping documents you didn't expect, usually PDFs, ZIPs, or Office docs." }
           ].map((flag, idx) => (
             <div key={idx} className="flex gap-4">
                <div className="mt-1 bg-red-100 text-red-600 w-8 h-8 flex items-center justify-center rounded-full font-bold shrink-0">{idx + 1}</div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{flag.title}</h3>
                  <p className="text-slate-600 text-lg leading-relaxed">{flag.desc}</p>
                </div>
             </div>
           ))}
        </div>
      </div>
    )
  },

  // Slide 7: Red Flags in Phishing Emails
  {
    title: "Red Flags Checklist",
    speakerNotes: "Run through this checklist mentally every time an email asks you to click a link or download an attachment.",
    visualSuggestion: "A visual checklist with large checkboxes.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-white items-center justify-center">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Red Flags Checklist</h2>
        <div className="grid grid-cols-2 gap-6 w-full max-w-4xl">
          {[
            "Unexpected messages from internal or external sources",
            "Threatening language ('Account suspended', 'Final warning')",
            "Requests for credentials or sensitive data",
            "Fake invoices or receipts you didn't purchase",
            "Misspellings and poor grammar",
            "Suspicious links (hover to verify)",
            "Unusual attachments (.zip, .exe, macro-enabled docs)",
            "Too-good-to-be-true offers (Free gift cards, prizes)"
          ].map((flag, idx) => (
            <div key={idx} className="flex items-start gap-4 p-4 border border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
               <div className="mt-1 w-6 h-6 border-2 border-primary-500 rounded flex items-center justify-center shrink-0"></div>
               <span className="text-lg font-medium text-slate-800">{flag}</span>
            </div>
          ))}
        </div>
      </div>
    )
  },

  // Slide 8: Verifying Email Legitimacy
  {
    title: "How to Verify Legitimacy",
    speakerNotes: "When in doubt, use alternate channels to verify. Do not use the phone number or link provided in the suspicious email.",
    visualSuggestion: "A 'DO and DON'T' layout.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-slate-50">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-12 text-center">Verification Strategies</h2>
        
        <div className="flex-1 flex gap-8 max-w-5xl mx-auto w-full">
           <div className="w-1/2 bg-white p-8 rounded-2xl border-t-8 border-green-500 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <CheckCircle className="text-green-500" /> Actions to Take
              </h3>
              <ul className="space-y-6">
                 <li className="flex flex-col gap-1">
                   <span className="font-bold text-lg">Hover over links</span>
                   <span className="text-slate-600">Inspect the URL before clicking. Ensure it matches the expected domain.</span>
                 </li>
                 <li className="flex flex-col gap-1">
                   <span className="font-bold text-lg">Navigate manually</span>
                   <span className="text-slate-600">If an email claims your bank account has a problem, open your browser and type the bank's URL directly.</span>
                 </li>
                 <li className="flex flex-col gap-1">
                   <span className="font-bold text-lg">Contact sender via known channel</span>
                   <span className="text-slate-600">Call the person using a number from the corporate directory, not the email signature.</span>
                 </li>
              </ul>
           </div>

           <div className="w-1/2 bg-white p-8 rounded-2xl border-t-8 border-red-500 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <AlertTriangle className="text-red-500" /> Actions to Avoid
              </h3>
              <ul className="space-y-6">
                 <li className="flex flex-col gap-1">
                   <span className="font-bold text-lg">Never click 'Unsubscribe' in spam</span>
                   <span className="text-slate-600">Clicking links in phishing emails simply verifies to the attacker that your email is active.</span>
                 </li>
                 <li className="flex flex-col gap-1">
                   <span className="font-bold text-lg">Never download unexpected files</span>
                   <span className="text-slate-600">Especially macro-enabled Office documents (.docm, .xlsm) or executables.</span>
                 </li>
                 <li className="flex flex-col gap-1">
                   <span className="font-bold text-lg">Never reply to the attacker</span>
                   <span className="text-slate-600">Do not engage, even to tell them you know it's a scam. Just report and delete.</span>
                 </li>
              </ul>
           </div>
        </div>
      </div>
    )
  },

  // Slide 9: Recognizing Fake Websites
  {
    title: "Recognizing Fake Websites",
    speakerNotes: "Phishing URLs often use typosquatting or subdomains to look legitimate at a glance. Always check the root domain.",
    visualSuggestion: "Provide visual breakdowns of URLs.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-white">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Deconstructing URLs</h2>
        <p className="text-xl text-slate-600 mb-12">Attackers manipulate URLs to deceive the eye. Learn to read from right to left.</p>
        
        <div className="flex-1 flex flex-col gap-8 w-full max-w-4xl mx-auto">
           {/* Real URL */}
           <div className="bg-green-50 border border-green-200 p-6 rounded-xl flex flex-col gap-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-2 bg-green-500 text-white text-xs font-bold uppercase rounded-bl-lg">Legitimate</div>
             <p className="font-medium text-green-900 mb-2">The actual domain is always immediately to the left of the .com (or top-level domain), excluding paths.</p>
             <div className="font-mono text-xl bg-white p-4 rounded-lg border border-green-200 shadow-sm flex">
                <span className="text-slate-400">https://</span>
                <span className="text-slate-400">login.</span>
                <span className="text-green-600 font-bold border-b-2 border-green-600">microsoft.com</span>
                <span className="text-slate-400">/en-us/</span>
             </div>
           </div>

           {/* Fake URL 1: Subdomain trick */}
           <div className="bg-red-50 border border-red-200 p-6 rounded-xl flex flex-col gap-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-2 bg-red-500 text-white text-xs font-bold uppercase rounded-bl-lg">Phishing: Subdomain Trick</div>
             <p className="font-medium text-red-900 mb-2">Here, 'microsoft' is acting as a subdomain for a malicious root domain.</p>
             <div className="font-mono text-xl bg-white p-4 rounded-lg border border-red-200 shadow-sm flex flex-wrap">
                <span className="text-slate-400">https://</span>
                <span className="text-slate-800">login-microsoft.</span>
                <span className="text-red-600 font-bold border-b-2 border-red-600">auth-update-center.com</span>
                <span className="text-slate-400">/</span>
             </div>
           </div>

           {/* Fake URL 2: Typosquatting */}
           <div className="bg-red-50 border border-red-200 p-6 rounded-xl flex flex-col gap-4 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-2 bg-red-500 text-white text-xs font-bold uppercase rounded-bl-lg">Phishing: Typosquatting</div>
             <p className="font-medium text-red-900 mb-2">Notice the visual similarity (rn instead of m).</p>
             <div className="font-mono text-xl bg-white p-4 rounded-lg border border-red-200 shadow-sm flex flex-wrap">
                <span className="text-slate-400">https://</span>
                <span className="text-slate-400">www.</span>
                <span className="text-red-600 font-bold border-b-2 border-red-600 relative">
                  micros0ft.com
                  <div className="absolute -bottom-1 left-[6ch] w-3 h-1 bg-red-500 animate-pulse"></div>
                </span>
                <span className="text-slate-400">/login</span>
             </div>
           </div>
        </div>
      </div>
    )
  },

  // Slide 10: Case Study 1
  {
    title: "Real-World Case Study: The Fake Invoice",
    speakerNotes: "Let's look at a real-world example of a devastating phishing attack. In 2013, Target was breached not through a direct hack, but via a phishing attack on their HVAC vendor.",
    visualSuggestion: "Storytelling layout highlighting the timeline and impact.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-slate-50">
         <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">Case Study: The Vendor Escalation</h2>
         <div className="flex-1 flex gap-8">
            <div className="w-1/3 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-center">
               <AlertTriangle className="w-12 h-12 text-red-500 mb-4" />
               <h3 className="text-xl font-bold mb-2">The Incident</h3>
               <p className="text-slate-600 mb-6">A major retailer was breached when attackers stole network credentials from a third-party HVAC vendor.</p>
               
               <h3 className="text-xl font-bold mb-2">The Attack Method</h3>
               <p className="text-slate-600">A spear-phishing email containing a malicious PDF invoice was sent to the vendor's employees, installing a trojan to steal passwords.</p>
            </div>
            <div className="w-2/3 flex items-center">
               <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
                     <h4 className="text-red-900 font-bold text-lg mb-2">Impact</h4>
                     <ul className="list-disc pl-5 text-red-800 space-y-2">
                        <li>Over 40 million credit and debit card numbers stolen.</li>
                        <li>70 million customer records compromised.</li>
                        <li>Estimated cost: Over $200 Million.</li>
                     </ul>
                  </div>
                  <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
                     <h4 className="text-green-900 font-bold text-lg mb-2">Lessons Learned</h4>
                     <ul className="list-disc pl-5 text-green-800 space-y-2">
                        <li>Third-party risk is your risk. Vendors must have strict security training.</li>
                        <li>Network segmentation is critical.</li>
                        <li>Never open unexpected invoices or PDFs.</li>
                     </ul>
                  </div>
               </div>
            </div>
         </div>
      </div>
    )
  },

  // Slide 11: Case Study 2
  {
    title: "Real-World Case Study: CEO Fraud",
    speakerNotes: "Business Email Compromise (BEC) is incredibly lucrative. Here is how a finance firm lost millions.",
    visualSuggestion: "Timeline of the attack.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-white">
         <h2 className="text-4xl font-display font-bold text-slate-900 mb-12 text-center">Case Study: The Urgent Transfer</h2>
         <div className="flex-1 flex flex-col justify-center max-w-4xl mx-auto w-full gap-8">
            <div className="flex items-center gap-6">
               <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xl shrink-0">1</div>
               <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 flex-1">
                  <h4 className="font-bold text-lg">The Compromise</h4>
                  <p className="text-slate-600">Attackers gain access to the CEO's email account via a credential harvesting phishing link.</p>
               </div>
            </div>
            <div className="flex items-center gap-6">
               <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xl shrink-0">2</div>
               <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 flex-1">
                  <h4 className="font-bold text-lg">The Setup</h4>
                  <p className="text-slate-600">Attackers monitor the CEO's inbox for weeks to learn their communication style and wait for them to travel.</p>
               </div>
            </div>
            <div className="flex items-center gap-6">
               <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-xl shrink-0">3</div>
               <div className="bg-red-50 p-6 rounded-xl border border-red-200 flex-1">
                  <h4 className="font-bold text-lg text-red-900">The Execution</h4>
                  <p className="text-red-800">An email is sent from the CEO's actual account to the CFO: 'I am boarding a flight. Execute a $500k wire transfer for our newest acquisition immediately.'</p>
               </div>
            </div>
            <div className="mt-4 text-center">
               <div className="inline-block bg-green-100 text-green-800 px-6 py-3 rounded-lg font-bold">
                  Prevention: Always require voice verification for large financial transfers, even if the email comes from the real account.
               </div>
            </div>
         </div>
      </div>
    )
  },

  // Slide 13: Best Practices
  {
    title: "Best Practices to Stay Safe",
    speakerNotes: "Technology alone cannot save us. It requires a combination of tools and critical thinking.",
    visualSuggestion: "A visually bold checklist layout.",
    component: () => (
      <div className="h-full flex p-12 bg-slate-900 text-white items-center">
         <div className="w-1/2 pr-12">
            <h2 className="text-5xl font-display font-bold mb-6 text-white leading-tight">Your Defense Arsenal</h2>
            <p className="text-xl text-primary-200 font-light mb-8">Follow these non-negotiable rules to drastically reduce your risk profile.</p>
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
               <h4 className="font-bold text-primary-400 mb-2 uppercase tracking-wider text-sm">The Golden Rule</h4>
               <p className="text-2xl font-display italic text-white">"Think before you click."</p>
            </div>
         </div>
         <div className="w-1/2 space-y-4">
            {[
              { title: "Enable Multi-Factor Authentication (MFA)", desc: "The single most effective control. Stops 99% of automated credential attacks." },
              { title: "Use a Password Manager", desc: "Generates and stores unique passwords. Password managers won't auto-fill on fake domains." },
              { title: "Keep Software Updated", desc: "Browser and OS updates patch vulnerabilities that malformed attachments exploit." },
              { title: "Report Suspicious Emails", desc: "Don't just delete them. Use the 'Report Phishing' button so security teams can block the sender enterprise-wide." }
            ].map((practice, i) => (
              <div key={i} className="flex gap-4 p-5 bg-slate-800/50 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors">
                 <div className="bg-primary-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shrink-0 mt-1">{i+1}</div>
                 <div>
                   <h3 className="text-xl font-bold text-white mb-1">{practice.title}</h3>
                   <p className="text-slate-400 text-sm">{practice.desc}</p>
                 </div>
              </div>
            ))}
         </div>
      </div>
    )
  },

  // Slide 11: What if you click?
  {
    title: "Incident Response: If You Click",
    speakerNotes: "Mistakes happen. Time is the most critical factor. Report it immediately. Do not hide it out of embarrassment.",
    visualSuggestion: "A step-by-step flowchart or timeline.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-white">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-4 text-center">What If You Clicked?</h2>
        <p className="text-xl text-slate-600 mb-12 text-center max-w-2xl mx-auto">Do not panic. Do not hide it. Immediate action limits the damage.</p>
        
        <div className="flex-1 flex items-center justify-center px-12">
            <div className="grid grid-cols-4 gap-4 w-full">
               
               {[
                 { step: "1", title: "Disconnect", desc: "Unplug from the network/Wi-Fi immediately to stop malware spread.", color: "border-red-500", bg: "bg-red-50", text: "text-red-700" },
                 { step: "2", title: "Report", desc: "Call the IT Security Desk immediately. Do NOT email them if you are compromised.", color: "border-orange-500", bg: "bg-orange-50", text: "text-orange-700" },
                 { step: "3", title: "Change Passwords", desc: "From a different, clean device, change credentials for the compromised account.", color: "border-blue-500", bg: "bg-blue-50", text: "text-blue-700" },
                 { step: "4", title: "Monitor", desc: "Watch for secondary attacks, unexpected MFA prompts, or strange account activity.", color: "border-green-500", bg: "bg-green-50", text: "text-green-700" },
               ].map((item, i) => (
                 <div key={i} className={`p-6 rounded-2xl border-t-4 shadow-lg ${item.color} ${item.bg} flex flex-col gap-4 relative`}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${item.color.replace('border-', 'bg-')} text-white shadow-md absolute -top-6 left-6`}>
                      {item.step}
                    </div>
                    <h3 className={`text-xl font-bold mt-4 ${item.text}`}>{item.title}</h3>
                    <p className="text-slate-700 font-medium">{item.desc}</p>
                    
                    {/* Arrow connecting blocks */}
                    {i < 3 && (
                      <div className="hidden lg:block absolute top-1/2 -right-6 transform -translate-y-1/2 z-10 text-slate-300">
                        <ArrowRight className="w-8 h-8" />
                      </div>
                    )}
                 </div>
               ))}

            </div>
        </div>
      </div>
    )
  },

  // Slide 15: Organizational Process
  {
    title: "Organizational Reporting Process",
    speakerNotes: "Knowing how to report is just as important as identifying the threat.",
    visualSuggestion: "Clear, simple instructions layout.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-white">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-8">How to Report an Incident</h2>
        <div className="flex-1 flex gap-8">
           <div className="w-1/2 space-y-6">
              <div className="bg-primary-50 p-6 rounded-2xl border border-primary-200">
                 <h3 className="text-xl font-bold text-primary-900 mb-2">1. Who to Notify</h3>
                 <p className="text-primary-800">Immediately contact the IT Security Center or the designated Incident Response Team. Do not forward the email to your manager.</p>
              </div>
              <div className="bg-primary-50 p-6 rounded-2xl border border-primary-200">
                 <h3 className="text-xl font-bold text-primary-900 mb-2">2. How to Report</h3>
                 <p className="text-primary-800">Use the built-in "Report Phishing" button in Outlook/Gmail. This packages the email headers so security analysts can investigate. If instructed, call the emergency line: Ext. 9954.</p>
              </div>
              <div className="bg-primary-50 p-6 rounded-2xl border border-primary-200">
                 <h3 className="text-xl font-bold text-primary-900 mb-2">3. Why Minutes Matter</h3>
                 <p className="text-primary-800">Attackers move laterally. Reporting immediately allows IT to block the malicious domains, revoke tokens, and scrub the email from everyone else's inbox before they click.</p>
              </div>
           </div>
           <div className="w-1/2 bg-slate-50 flex flex-col justify-center p-8 rounded-3xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-4 text-center">Sample Reporting Template</h3>
              <div className="bg-white p-6 border border-slate-300 rounded font-mono text-sm leading-relaxed text-slate-700 shadow-sm">
                 <p>To: security@company.com</p>
                 <p>Subject: Suspected Phishing Email</p>
                 <p className="mt-4">Team,</p>
                 <p className="mt-2">I received a suspicious email claiming to be from HR regarding 'Urgent Salary Updates'. I did not click any links.</p>
                 <p className="mt-2">Sender: hr-updates@external-domain.com</p>
                 <p>Subject: Urgent Salary Updates</p>
                 <p className="mt-2">The original email is attached to this message securely.</p>
              </div>
           </div>
        </div>
      </div>
    )
  },

  // Slide 16: Interactive Spot The Phish
  {
    title: "Activity: Spot The Phish",
    speakerNotes: "Let's put this into practice. Examine the email and click on everything that looks suspicious.",
    visualSuggestion: "The custom interactive component.",
    component: () => <SpotThePhish />
  },

  // Slide 13: Interactive Quiz
  {
    title: "Scenario Quiz",
    speakerNotes: "Test your knowledge with these scenarios.",
    visualSuggestion: "The custom interactive quiz component.",
    component: () => <InteractiveQuiz title="Phishing Scenarios" questions={[
      {
        scenario: "You receive an email from IT saying your password expires in 1 hour. It contains a link to 'outlook-portal-update.com'. What do you do?",
        options: [
          "Click the link and update the password quickly to avoid being locked out.",
          "Forward the email to your colleagues to warn them.",
          "Ignore it and wait to see if you get locked out.",
          "Report it to IT using the official channels and do not click the link."
        ],
        correctAnswer: 3,
        explanation: "Always report suspicious emails. The URL 'outlook-portal-update.com' is a fake domain designed to steal credentials."
      },
      {
        scenario: "The CEO emails you directly asking for an urgent wire transfer to a new vendor. He says he is in a meeting and cannot be called. What do you do?",
        options: [
          "Process the transfer immediately to impress the CEO.",
          "Reply to the email asking for confirmation.",
          "Call the CEO's administrative assistant or contact the CEO via an established corporate chat (Teams/Slack) to verify.",
          "Process half the transfer to be safe."
        ],
        correctAnswer: 2,
        explanation: "This is a classic 'Whaling' or CEO fraud attack. Always verify out-of-band (using a different communication method)."
      },
      {
        scenario: "You get an SMS text claiming a FedEx package could not be delivered and you need to pay a $2.00 fee via a provided link.",
        options: [
          "Pay the $2.00 fee, it's a small amount.",
          "Navigate to the official FedEx website on your own and check your tracking number if you have one.",
          "Reply 'STOP' to the text.",
          "Click the link to see what package it is, but don't enter payment info."
        ],
        correctAnswer: 1,
        explanation: "This is Smishing. Never click links in unexpected texts. Manually navigate to official websites."
      },
      {
        scenario: "You receive an invoice attached as a ZIP file from a vendor you loosely recognize. The email subject is 'Past Due Invoice 4092'.",
        options: [
          "Open the ZIP file to check if it's yours.",
          "Forward it to Accounts Payable immediately.",
          "Do not open the attachment. Contact the vendor via phone to verify if they sent it.",
          "Reply to the email and ask what it's for."
        ],
        correctAnswer: 2,
        explanation: "ZIP files and Office macros are common malware delivery methods. Never open unexpected attachments. Verify via phone."
      },
      {
        scenario: "You accidentally clicked a phishing link and entered your corporate password. What is your immediate next step?",
        options: [
          "Clear your browser history and cache.",
          "Wait to see if anything bad happens.",
          "Run an antivirus scan of the computer.",
          "Contact the IT / Security incident response team immediately."
        ],
        correctAnswer: 3,
        explanation: "Speed is critical. IT can disable your account, reset tokens, and prevent lateral movement if notified immediately."
      }
    ]} />
  },

  // Slide 14: Interactive True/False
  {
    title: "True or False Knowledge Check",
    speakerNotes: "Final knowledge check. Let's see how well we understand the concepts.",
    visualSuggestion: "The custom interactive quiz component adapted for True/False.",
    component: () => <InteractiveQuiz title="Cybersecurity True/False" questions={[
      {
        scenario: "A website is always safe and legitimate if it has a padlock icon in the browser (HTTPS).",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation: "False. HTTPS only means the connection is encrypted. Anyone, including scammers, can get a free SSL certificate for a fake website."
      },
      {
        scenario: "Phishing attacks only happen via email.",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation: "False. Phishing can happen via SMS (Smishing), phone calls (Vishing), and social media manipulation."
      },
      {
        scenario: "Mac computers and Apple devices cannot get viruses or be affected by phishing.",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation: "False. Phishing targets the human user to hand over credentials, which compromises accounts regardless of the underlying operating system."
      },
      {
        scenario: "Using a password manager can help protect you from phishing.",
        options: ["True", "False"],
        correctAnswer: 0,
        explanation: "True. Password managers will not auto-fill your credentials on a fake URL, acting as a great secondary check."
      },
      {
        scenario: "If an email comes from a known colleague's internal email address, it is 100% safe.",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation: "False. The colleague's account might be compromised by an attacker who is now using it to attack others internally."
      }
    ]} />
  },

  // Slide 15: Key Takeaways
  {
    title: "Key Takeaways",
    speakerNotes: "Remember the mantra: Stop, Think, Connect. Be a human firewall.",
    visualSuggestion: "Strong summary layout.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-primary-900 text-white items-center justify-center text-center relative">
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-800 to-primary-950"></div>
         <div className="relative z-10">
            <Shield className="w-24 h-24 text-primary-400 mx-auto mb-8" />
            <h2 className="text-5xl font-display font-bold mb-12">The Human Firewall Strategy</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
               {[
                 { word: "STOP", text: "Resist the urge to react immediately to emotional triggers." },
                 { word: "INSPECT", text: "Hover over links and verify sender domains meticulously." },
                 { word: "VERIFY", text: "Use out-of-band communication for unusual requests." },
                 { word: "REPORT", text: "A clicked link is a mistake. A hidden click is a breach." }
               ].map((item, i) => (
                 <div key={i} className="flex flex-col gap-4">
                    <div className="bg-primary-800/50 rounded-2xl p-6 border border-primary-700/50 backdrop-blur aspect-square flex flex-col justify-center">
                       <h3 className="text-2xl font-bold text-white tracking-widest mb-4">{item.word}</h3>
                       <p className="text-primary-200 text-sm">{item.text}</p>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    )
  },

  // Slide 16: Thank You
  {
    title: "Q & A",
    speakerNotes: "Thank you for participating. Are there any questions?",
    visualSuggestion: "Clean closing slide with contact info.",
    component: () => (
      <div className="h-full flex flex-col p-12 bg-white items-center justify-center text-center">
         <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
            <CheckCircle className="w-12 h-12" />
         </div>
         <h2 className="text-5xl font-display font-bold text-slate-900 mb-6">Training Complete</h2>
         <p className="text-2xl text-slate-600 mb-12 max-w-2xl">Thank you for your commitment to keeping our organization secure.</p>
         
         <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 w-full max-w-xl">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Questions or Concerns?</h3>
            <div className="space-y-4 text-slate-600 text-lg">
               <p>Security Operations Center: <span className="font-mono font-medium text-primary-600">secops@company.com</span></p>
               <p>Internal Emergency: <span className="font-mono font-medium text-primary-600">Ext. 9954</span></p>
            </div>
         </div>
      </div>
    )
  },

  // Slide 17: Certificate
  {
    title: "Certification",
    speakerNotes: "Please enter your name to claim your course completion certificate.",
    visualSuggestion: "A clean certificate generation form with an award icon.",
    component: () => <CertificateSlide />
  }
];
