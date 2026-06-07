import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Award, Download, PartyPopper } from 'lucide-react';

// ── Confetti particle type ──────────────────────────────────────────────────
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  rotationSpeed: number;
  shape: 'rect' | 'circle' | 'strip';
  opacity: number;
  gravity: number;
}

const COLORS = [
  '#f59e0b', '#ef4444', '#3b82f6', '#10b981',
  '#8b5cf6', '#ec4899', '#06b6d4', '#f97316',
  '#a3e635', '#fb7185',
];

function createParticle(canvasWidth: number, canvasHeight: number): Particle {
  const fromLeft = Math.random() < 0.5;
  const angle = (Math.random() * Math.PI) / 2.2 - Math.PI / 4.4;
  // Slow speed range
  const speed = 3.5 + Math.random() * 5;
  return {
    x: fromLeft ? canvasWidth * 0.15 : canvasWidth * 0.85,
    y: canvasHeight,
    vx: (fromLeft ? 1 : -1) * Math.cos(angle) * speed + (Math.random() - 0.5) * 2,
    vy: -Math.abs(Math.sin(angle) * speed) - 2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: 7 + Math.random() * 9,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 3.5, // slow spin
    shape: ['rect', 'circle', 'strip'][Math.floor(Math.random() * 3)] as Particle['shape'],
    opacity: 1,
    gravity: 0.06 + Math.random() * 0.07, // low gravity = slow fall
  };
}

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save();
  ctx.globalAlpha = p.opacity;
  ctx.fillStyle = p.color;
  ctx.translate(p.x, p.y);
  ctx.rotate((p.rotation * Math.PI) / 180);
  if (p.shape === 'circle') {
    ctx.beginPath();
    ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.shape === 'strip') {
    ctx.fillRect(-p.size / 6, -p.size, p.size / 3, p.size * 2);
  } else {
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
  }
  ctx.restore();
}

// ── Confetti overlay ────────────────────────────────────────────────────────
function ConfettiOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const burstCount = useRef(0);

  const spawnBurst = useCallback((canvasWidth: number, canvasHeight: number) => {
    for (let i = 0; i < 70; i++) {
      particles.current.push(createParticle(canvasWidth, canvasHeight));
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Three staggered bursts for a sustained shower
    spawnBurst(canvas.width, canvas.height);
    const t1 = setTimeout(() => spawnBurst(canvas.width, canvas.height), 700);
    const t2 = setTimeout(() => { spawnBurst(canvas.width, canvas.height); burstCount.current = 3; }, 1400);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.995;
        p.rotation += p.rotationSpeed;
        // Start fading only when past 65% of canvas height
        if (p.y > canvas.height * 0.65) p.opacity -= 0.008;
        drawParticle(ctx, p);
      });

      particles.current = particles.current.filter(p => p.opacity > 0);

      if (particles.current.length > 0 || burstCount.current < 3) {
        rafRef.current = requestAnimationFrame(loop);
      }
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [spawnBurst]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9999 }}
    />
  );
}

// Inject success section keyframe once
const KEYFRAME_ID = '__cert_fadein__';
if (typeof document !== 'undefined' && !document.getElementById(KEYFRAME_ID)) {
  const style = document.createElement('style');
  style.id = KEYFRAME_ID;
  style.textContent = `
    @keyframes fadeSlideUp {
      0%   { opacity: 0; transform: translateY(24px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    .cert-success-anim {
      animation: fadeSlideUp 0.6s ease both;
    }
  `;
  document.head.appendChild(style);
}

// ── Main component ──────────────────────────────────────────────────────────
export function CertificateSlide({ onComplete }: { onComplete?: () => void }) {
  const [name, setName] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw certificate background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 800, 600);

    // Decorative border
    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, 760, 560);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.strokeRect(35, 35, 730, 530);

    // Header
    ctx.fillStyle = '#1e3a8a';
    ctx.font = 'bold 40px Arial, sans-serif';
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

    setDownloaded(true);
    if (onComplete) onComplete();
  };

  return (
    <>
      {downloaded && <ConfettiOverlay />}

      <div className="h-full flex flex-col items-center justify-center p-6 sm:p-8 lg:p-12 overflow-y-auto bg-slate-50 text-center">

        {!downloaded ? (
          // ── Pre-download state ──────────────────────────────────────────
          <>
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
          </>
        ) : (
          // ── Post-download congratulations (inline, no popup) ────────────
          <div className="cert-success-anim flex flex-col items-center gap-6 max-w-xl">
            {/* Trophy / celebration icon */}
            <div className="flex gap-4 text-5xl select-none">
              <span>🎉</span>
              <span>🏆</span>
              <span>🎊</span>
            </div>

            <h2 className="text-4xl font-display font-bold text-slate-900">
              Training Complete!
            </h2>

            <p className="text-xl text-slate-600 leading-relaxed">
              Well done,{' '}
              <span className="font-semibold text-blue-600">
                {name.trim() || 'Champion'}
              </span>
              ! You've successfully completed the{' '}
              <span className="font-semibold text-slate-800">
                SecureClick: Phishing Prevention Training
              </span>
              . Your certificate has been downloaded — keep it as proof of your commitment to cybersecurity.
            </p>

            {/* Certificate preview badge */}
            <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl px-6 py-4 w-full">
              <Award className="w-8 h-8 text-blue-600 shrink-0" />
              <div className="text-left">
                <p className="font-semibold text-slate-800 text-sm">Certificate downloaded</p>
                <p className="text-slate-500 text-xs">phishing-awareness-certificate.png</p>
              </div>
              <span className="ml-auto text-green-500 text-lg">✓</span>
            </div>

            <p className="text-sm text-slate-400 italic">
              Stay vigilant — you're now better equipped to protect yourself and your organization. 🛡️
            </p>

            {/* Re-download link */}
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 text-sm text-blue-500 hover:text-blue-700 underline underline-offset-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download again
            </button>
          </div>
        )}

        {/* Hidden canvas for certificate generation */}
        <canvas ref={canvasRef} width={800} height={600} className="hidden" />
      </div>
    </>
  );
}
