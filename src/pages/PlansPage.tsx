import React, { useState } from 'react';
import { Check, ShieldCheck } from 'lucide-react';

export const PlansPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const singlePlanFeatures = [
    'Access to one selected course track',
    'Pre-production and studio materials',
    'Practical assignments & raw project footage',
    'Community access & group discussions',
    'Real project opportunities',
  ];

  const bundlePlanFeatures = [
    'Access to multiple course tracks (Editing, After Effects, Photoshop)',
    'Extended studio learning period',
    'Advanced practical assignments & asset packs',
    'Direct community access & creative mentors',
    'Commercial client project eligibility',
    'Comprehensive pre-production & post-production mastery',
  ];

  return (
    <div className="bg-[#121212] text-[#e2e1d3] min-h-screen py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto space-y-20">
      {/* Hero */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-10">
        <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
          MEMBERSHIP & ENROLLMENT
        </span>
        <h1 className="font-['Anton',sans-serif] text-[clamp(2.5rem,6vw,5.5rem)] text-[#e2e1d3] uppercase tracking-tight leading-none">
          Choose Your Learning Journey.
        </h1>
        <p className="text-[#e2e1d3]/80 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
          Flexible plans designed for students who want to learn at their own pace. Gain practical tools, real portfolio feedback, and community support.
        </p>
      </section>

      {/* Plans Comparison Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
        {/* 1. SINGLE PLAN */}
        <div
          id="single-plan"
          className="scroll-mt-28 bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-12 flex flex-col justify-between space-y-8 shadow-2xl"
        >
          <div className="space-y-6 font-sans">
            <div className="flex items-center justify-between">
              <span className="w-8 h-8 rounded-full bg-[#121212] border border-[#e2e1d3]/20 flex items-center justify-center text-xs font-mono font-bold text-[#E32726]">
                01
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-[#e2e1d3]/50">
                Focused Track
              </span>
            </div>

            <div>
              <h2 className="font-['Anton',sans-serif] text-3xl sm:text-4xl text-[#e2e1d3] uppercase tracking-tight">
                1-Month Single Plan
              </h2>
              <p className="text-xs sm:text-sm text-[#e2e1d3]/70 mt-2 font-sans">
                Perfect for students who want to focus on one skill.
              </p>
            </div>

            <div className="pt-2 border-t border-[#e2e1d3]/15">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#e2e1d3] mb-4">
                What's Included:
              </h4>
              <ul className="space-y-3 font-sans">
                {singlePlanFeatures.map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-[#e2e1d3]/80">
                    <span className="w-4 h-4 rounded-full bg-[#E32726]/20 text-[#E32726] flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => setSelectedPlan('1-Month Single Plan')}
            className="w-full py-4 rounded-full bg-white/5 hover:bg-white/10 text-[#e2e1d3] hover:text-white border border-[#e2e1d3]/20 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            Choose This Plan
          </button>
        </div>

        {/* 2. BUNDLE PLAN */}
        <div
          id="bundle-plan"
          className="scroll-mt-28 bg-[#181818] border-2 border-[#E32726] rounded-3xl p-8 sm:p-12 flex flex-col justify-between space-y-8 shadow-2xl relative"
        >
          {/* Accent Badge */}
          <div className="absolute -top-3.5 right-8 px-4 py-1 rounded-full bg-[#E32726] text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-md shadow-[#E32726]/30">
            Recommended
          </div>

          <div className="space-y-6 font-sans">
            <div className="flex items-center justify-between">
              <span className="w-8 h-8 rounded-full bg-[#E32726] text-white flex items-center justify-center text-xs font-mono font-bold">
                02
              </span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E32726]">
                Comprehensive Mastery
              </span>
            </div>

            <div>
              <h2 className="font-['Anton',sans-serif] text-3xl sm:text-4xl text-[#e2e1d3] uppercase tracking-tight">
                2-Month Bundle Plan
              </h2>
              <p className="text-xs sm:text-sm text-[#e2e1d3]/70 mt-2 font-sans">
                Learn more. Explore more. Create more. Perfect for students who want to develop multiple creative skills.
              </p>
            </div>

            <div className="pt-2 border-t border-[#e2e1d3]/15">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#e2e1d3] mb-4">
                What's Included:
              </h4>
              <ul className="space-y-3 font-sans">
                {bundlePlanFeatures.map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-[#e2e1d3]/90 font-medium">
                    <span className="w-4 h-4 rounded-full bg-[#E32726] text-white flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => setSelectedPlan('2-Month Bundle Plan')}
            className="w-full py-4 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#E32726]/25 cursor-pointer"
          >
            Get the Bundle
          </button>
        </div>
      </section>

      {/* Plan Selection Modal Dialog */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 max-w-md w-full text-center space-y-5 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-[#E32726]/15 text-[#E32726] mx-auto flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-['Anton',sans-serif] text-2xl text-[#e2e1d3] uppercase tracking-wide">
              Enroll in {selectedPlan}
            </h3>
            <p className="text-xs text-[#e2e1d3]/70 font-sans leading-relaxed">
              You are ready to take your creative career to the next level. Click continue to finalize your student profile and access course assignments.
            </p>
            <div className="pt-2 space-y-2 font-sans">
              <a
                href="/student?tab=register"
                className="w-full py-3.5 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold uppercase tracking-wider block transition-all shadow-md shadow-[#E32726]/20"
              >
                Proceed to Registration
              </a>
              <button
                onClick={() => setSelectedPlan(null)}
                className="w-full py-2.5 text-xs text-[#e2e1d3]/50 hover:text-white cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
