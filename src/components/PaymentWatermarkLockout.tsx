import React, { useEffect } from 'react';
import { AlertTriangle, Lock, ShieldAlert, Ban } from 'lucide-react';

export const PaymentWatermarkLockout: React.FC = () => {
  useEffect(() => {
    // Completely disable scrolling on html and body
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalBodyHeight = document.body.style.height;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.height = '100vh';

    // Intercept and prevent all interaction events
    const preventAll = (e: Event) => {
      e.stopPropagation();
    };

    const blockKeys = (e: KeyboardEvent) => {
      // Block scrolling and navigation keys
      if (
        ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', 'Tab'].includes(
          e.code
        )
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', preventAll, { passive: false });
    window.addEventListener('touchmove', preventAll, { passive: false });
    window.addEventListener('keydown', blockKeys, { capture: true });

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.height = originalBodyHeight;
      window.removeEventListener('wheel', preventAll);
      window.removeEventListener('touchmove', preventAll);
      window.removeEventListener('keydown', blockKeys);
    };
  }, []);

  // Diagonal repeating watermark text lines
  const watermarkLines = Array.from({ length: 14 });

  return (
    <div
      id="payment-lockout-overlay"
      className="fixed inset-0 z-[99999999] bg-[#0c0d0e]/95 backdrop-blur-2xl flex items-center justify-center overflow-hidden select-none pointer-events-auto cursor-not-allowed"
      style={{ touchAction: 'none' }}
      aria-modal="true"
      role="alertdialog"
      onClick={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* BACKGROUND DIAGONAL WATERMARK PATTERN */}
      <div
        className="absolute inset-[-100%] flex flex-col justify-around -rotate-12 pointer-events-none opacity-20 select-none overflow-hidden"
        aria-hidden="true"
      >
        {watermarkLines.map((_, idx) => (
          <div
            key={idx}
            className="whitespace-nowrap text-red-500 font-extrabold tracking-widest text-3xl md:text-5xl uppercase font-mono py-4 animate-pulse"
            style={{ animationDuration: `${3 + (idx % 3)}s` }}
          >
            CLIENT HAS NOT CLEARED PAYMENT • SITE LOCKED • PAYMENT OVERDUE • ACCESS SUSPENDED • UNPAID INVOICE •{' '}
            CLIENT HAS NOT CLEARED PAYMENT • SITE LOCKED • PAYMENT OVERDUE • ACCESS SUSPENDED • UNPAID INVOICE •{' '}
            CLIENT HAS NOT CLEARED PAYMENT • SITE LOCKED •
          </div>
        ))}
      </div>

      {/* GIANT CENTER DIAGONAL WATERMARK STAMP */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none -rotate-24 z-10"
        aria-hidden="true"
      >
        <div className="border-8 border-red-600/40 px-12 py-6 rounded-3xl bg-red-950/20 backdrop-blur-sm text-center">
          <p className="text-red-500/50 font-black text-5xl md:text-8xl tracking-widest uppercase font-mono leading-none">
            PAYMENT NOT CLEARED
          </p>
          <p className="text-white/40 font-mono tracking-widest text-lg md:text-2xl mt-4 uppercase font-bold">
            THE CLIENT HAS NOT CLEARED PAYMENT • ACCESS PROHIBITED
          </p>
        </div>
      </div>

      {/* WARNING TOP AND BOTTOM STRIPES */}
      <div className="absolute top-0 left-0 right-0 h-10 bg-red-600 flex items-center overflow-hidden text-black font-black font-mono text-xs md:text-sm tracking-widest uppercase shadow-lg z-30 pointer-events-none">
        <div className="animate-scroll-horizontal flex whitespace-nowrap">
          <span className="px-4">⚠ WARNING: SITE SUSPENDED • CLIENT HAS NOT CLEARED PAYMENT • ALL SERVICES TEMPORARILY DISABLED • CONTACT DEVELOPER TO RESTORE ACCESS • ⚠</span>
          <span className="px-4">⚠ WARNING: SITE SUSPENDED • CLIENT HAS NOT CLEARED PAYMENT • ALL SERVICES TEMPORARILY DISABLED • CONTACT DEVELOPER TO RESTORE ACCESS • ⚠</span>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-red-600 flex items-center overflow-hidden text-black font-black font-mono text-xs md:text-sm tracking-widest uppercase shadow-lg z-30 pointer-events-none">
        <div className="animate-scroll-horizontal-reverse flex whitespace-nowrap">
          <span className="px-4">⚠ WARNING: SITE SUSPENDED • CLIENT HAS NOT CLEARED PAYMENT • ALL SERVICES TEMPORARILY DISABLED • CONTACT DEVELOPER TO RESTORE ACCESS • ⚠</span>
          <span className="px-4">⚠ WARNING: SITE SUSPENDED • CLIENT HAS NOT CLEARED PAYMENT • ALL SERVICES TEMPORARILY DISABLED • CONTACT DEVELOPER TO RESTORE ACCESS • ⚠</span>
        </div>
      </div>

      {/* CENTER AUTHORITATIVE LOCKOUT CARD */}
      <div className="relative z-20 max-w-2xl mx-4 w-full bg-[#141517] border-2 border-red-600/80 rounded-2xl shadow-[0_0_80px_rgba(227,39,38,0.45)] p-6 md:p-10 text-center text-white">
        {/* Pulsing Lock Header */}
        <div className="flex justify-center items-center gap-3 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500 shadow-inner">
            <Lock className="w-9 h-9 stroke-[2.5]" />
          </div>
        </div>

        {/* Status Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/50 text-red-400 text-xs md:text-sm font-mono font-semibold tracking-wider uppercase mb-4">
          <Ban className="w-4 h-4" /> Account Suspended / Non-Payment
        </div>

        {/* Main Title */}
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase mb-3 font-mono">
          THE CLIENT HAS NOT CLEARED PAYMENT
        </h1>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-neutral-300 font-normal leading-relaxed mb-6">
          This website and its associated digital services have been <span className="text-red-400 font-bold underline">completely locked</span> due to non-settlement of project invoices. All pages, media, portal forms, and interactive features are offline.
        </p>

        {/* Notice Info Box */}
        <div className="bg-black/60 border border-neutral-800 rounded-xl p-4 md:p-5 text-left mb-6 space-y-2 text-xs md:text-sm font-mono">
          <div className="flex justify-between items-center pb-2 border-b border-neutral-800">
            <span className="text-neutral-500 uppercase">Project:</span>
            <span className="text-neutral-200 font-bold">Visual X Platform</span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-neutral-800">
            <span className="text-neutral-500 uppercase">Lock Status:</span>
            <span className="text-red-400 font-bold flex items-center gap-1">
              <ShieldAlert className="w-4 h-4 inline" /> Strict Lockout Active
            </span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-neutral-800">
            <span className="text-neutral-500 uppercase">Reason:</span>
            <span className="text-red-300 font-bold">Payment Overdue / Client Payment Not Cleared</span>
          </div>
          <div className="flex justify-between items-center pt-1">
            <span className="text-neutral-500 uppercase">Action Required:</span>
            <span className="text-amber-400 font-bold">Settle Pending Invoice in Full</span>
          </div>
        </div>

        {/* Warning Callout */}
        <div className="bg-red-950/40 border border-red-900/60 rounded-xl p-4 flex items-start gap-3 text-left">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <p className="text-xs md:text-sm text-red-200 leading-snug">
            <strong className="text-red-300">Notice to Client & Site Visitors:</strong> Normal site functionality and public access will be immediately restored once outstanding development charges have been received and verified.
          </p>
        </div>

        {/* Footer Note */}
        <div className="mt-6 pt-4 border-t border-neutral-800/80 text-[11px] text-neutral-500 font-mono tracking-wider uppercase">
          Visual X System Enforcement • All Interactions Disabled
        </div>
      </div>
    </div>
  );
};
