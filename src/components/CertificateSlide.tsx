import React, { useRef, useState } from 'react';
import { Award, Download } from 'lucide-react';

export function CertificateSlide({ onComplete }: { onComplete?: () => void }) {
  const [name, setName] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw certificate background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 800, 600);
    
    // Add decorative border
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, 760, 560);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.strokeRect(35, 35, 730, 530);

    // Header
    ctx.fillStyle = '#1e3a8a';
    ctx.font = 'bold 40px Arial, sans-serif'; // using standard fonts for canvas reliability
    ctx.textAlign = 'center';
    ctx.fillText('Certificate of Completion', 400, 120);

    // Subheader
    ctx.fillStyle = '#64748b';
    ctx.font = '20px Arial, sans-serif';
    ctx.fillText('This certifies that', 400, 200);

    // Name
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 48px Arial, sans-serif';
    ctx.fillText(name.trim() || 'Participant Name', 400, 280);

    // Body
    ctx.fillStyle = '#64748b';
    ctx.font = '20px Arial, sans-serif';
    ctx.fillText('has successfully completed the', 400, 360);
    
    ctx.fillStyle = '#1e3a8a';
    ctx.font = 'bold 32px Arial, sans-serif';
    ctx.fillText('SecureClick: Phishing Prevention Training', 400, 420);

    // Date
    const date = new Date().toLocaleDateString();
    ctx.fillStyle = '#64748b';
    ctx.font = '16px Arial, sans-serif';
    ctx.fillText(`Date of Completion: ${date}`, 400, 500);

    // Trigger download
    const link = document.createElement('a');
    link.download = 'phishing-awareness-certificate.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    if (onComplete) {
      onComplete();
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 sm:p-8 lg:p-12 overflow-y-auto bg-slate-50 text-center">
      <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-8 shadow-sm">
        <Award className="w-12 h-12" />
      </div>
      <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Claim Your Certificate</h2>
      <p className="text-lg text-slate-600 mb-10 max-w-xl">
        Congratulations on completing the SecureClick: Phishing Prevention Training! Enter your name below to generate and download your personalized certificate of completion.
      </p>

      <div className="flex flex-col gap-4 w-full max-w-md">
        <input 
          type="text" 
          placeholder="Enter your full name" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium text-center text-lg text-slate-900 bg-white shadow-sm"
        />
        <button 
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 px-6 py-3.5 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-medium transition-colors shadow-md shadow-primary-900/10 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 focus:ring-offset-gray-50"
        >
          <Download className="w-5 h-5" />
          Download Certificate
        </button>
      </div>

      {/* Hidden canvas element for drawing the certificate */}
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={600} 
        className="hidden"
      />
    </div>
  );
}
