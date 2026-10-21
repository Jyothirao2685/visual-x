import React, { useState } from 'react';
import { Lightbulb, Film, Megaphone, Sparkles, Check, ArrowRight, Send } from 'lucide-react';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

export const BrandsPage: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const contentOfferings = [
    'Social media content & reels',
    'High-production commercial films',
    'Posters and editorial brand systems',
    'Cinematography & photography',
    'Promotional & launch campaigns',
    'Creative direction & pre-production planning',
  ];

  return (
    <div className="bg-[#FBFCF8] text-[#121212] min-h-screen py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto space-y-24">
      {/* Hero */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-10">
        <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
          BRAND PARTNERSHIPS & MEDIA SOLUTIONS
        </span>
        <h1 className="font-['Limelight',cursive] text-[clamp(2.5rem,6vw,5.5rem)] uppercase tracking-tight text-[#121212] leading-none">
          Connect Your Brand With Creativity.
        </h1>
        <p className="text-[#121212]/80 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
          Visual X connects brands with fresh ideas, creative talent, and the next generation of creators. We create meaningful collaborations where brands get creative solutions while students gain valuable real-world experience.
        </p>
        <div className="pt-2">
          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-[#E32726]/25 hover:scale-105"
          >
            <span>Start a Brand Collaboration</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 1. CREATIVE COLLABORATION */}
      <section id="collaboration" className="scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white border border-black/10 rounded-3xl p-8 sm:p-14 shadow-lg">
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-xl bg-[#F4F5F0] border border-black/10 text-[#E32726] flex items-center justify-center">
              <Lightbulb className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">
              Creative Collaboration
            </span>
            <h2 className="font-['Limelight',cursive] text-2xl sm:text-4xl text-[#121212] uppercase tracking-tight leading-tight">
              Great Ideas Become Powerful When We Create Together.
            </h2>
            <p className="text-xs sm:text-sm text-[#121212]/80 leading-relaxed font-sans">
              Collaborate with Visual X and work with creative minds on exciting ideas, projects, and campaigns. We bring together creativity, pre-production planning, and fresh perspectives.
            </p>
            <div className="pt-2">
              <a
                href="#inquiry"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black/5 border border-black/10 hover:border-[#E32726] text-[#121212] hover:text-[#E32726] text-xs font-mono font-bold tracking-wider uppercase transition-all"
              >
                <span>Collaborate With VX</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div>
            <ImagePlaceholder
              title="Creative Collaboration Workshop"
              subtitle="Brand strategy session & co-creative ideation"
              aspect="16/9"
              theme="light"
              imageSrc="/assets/brand-collab.jpg"
              className="rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* 2. CONTENT CREATION */}
      <section id="content" className="scroll-mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white border border-black/10 rounded-3xl p-8 sm:p-14 shadow-lg">
          <div className="order-2 lg:order-1">
            <ImagePlaceholder
              title="High-Energy Content Production"
              subtitle="Commercial video shoot, lighting setup & digital assets"
              aspect="16/9"
              theme="light"
              imageSrc="/assets/brand-content.jpg"
              className="rounded-2xl"
            />
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            <div className="w-12 h-12 rounded-xl bg-[#F4F5F0] border border-black/10 text-[#E32726] flex items-center justify-center">
              <Film className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">
              Content Creation
            </span>
            <h2 className="font-['Limelight',cursive] text-2xl sm:text-4xl text-[#121212] uppercase tracking-tight leading-tight">
              Content That Connects. <br />Creativity That Performs.
            </h2>
            <p className="text-xs sm:text-sm text-[#121212]/80 leading-relaxed font-sans">
              From creative concepts to engaging digital content, Visual X helps brands create content that connects with modern audiences.
            </p>

            <div className="pt-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#121212] mb-3">
                Our Creative Content Includes:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {contentOfferings.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-[#121212]/80 font-sans">
                    <span className="w-4 h-4 rounded-full bg-[#E32726]/10 text-[#E32726] flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BRAND CAMPAIGNING & STUDENT TALENT */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div id="campaigning" className="scroll-mt-28 bg-white border border-black/10 rounded-3xl p-8 sm:p-10 space-y-6 flex flex-col justify-between shadow-md">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#F4F5F0] border border-black/10 text-[#E32726] flex items-center justify-center">
              <Megaphone className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">
              Brand Campaigning
            </span>
            <h3 className="font-['Limelight',cursive] text-2xl sm:text-3xl text-[#121212] uppercase tracking-tight">Turn Ideas Into Impact.</h3>
            <p className="text-xs sm:text-sm text-[#121212]/80 leading-relaxed font-sans">
              Visual X helps brands create engaging campaigns powered by creativity and fresh perspectives. We focus on creating campaigns that people can see, understand, and remember.
            </p>
          </div>
          <ImagePlaceholder
            title="Brand Campaign Showcase"
            subtitle="Multi-channel commercial launch"
            aspect="16/9"
            theme="light"
            imageSrc="/assets/brand-campaign.jpg"
            className="rounded-2xl"
          />
        </div>

        <div id="talent" className="scroll-mt-28 bg-white border border-black/10 rounded-3xl p-8 sm:p-10 space-y-6 flex flex-col justify-between shadow-md">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#F4F5F0] border border-black/10 text-[#E32726] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">
              Student Talent
            </span>
            <h3 className="font-['Limelight',cursive] text-2xl sm:text-3xl text-[#121212] uppercase tracking-tight">Discover the Next Generation of Creators.</h3>
            <p className="text-xs sm:text-sm text-[#121212]/80 leading-relaxed font-sans">
              Visual X gives brands access to talented students and young creators. Discover fresh talent, collaborate on projects, and support the next generation of creative professionals.
            </p>
          </div>
          <ImagePlaceholder
            title="Young Creative Talent Pool"
            subtitle="Student directors, cinematographers & editors"
            aspect="16/9"
            theme="light"
            imageSrc="/assets/brand-talent.jpg"
            className="rounded-2xl"
          />
        </div>
      </section>

      {/* BRAND INQUIRY FORM */}
      <section id="inquiry" className="max-w-3xl mx-auto scroll-mt-28 bg-white border border-black/10 rounded-3xl p-8 sm:p-12 shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">Let's Work Together</span>
          <h2 className="font-['Limelight',cursive] text-3xl sm:text-4xl uppercase tracking-tight text-[#121212]">Collaborate With Visual X</h2>
          <p className="text-xs text-[#121212]/70 font-sans">Tell us about your brand, campaign goals, or creative production needs.</p>
        </div>

        {formSubmitted ? (
          <div className="p-8 rounded-2xl bg-[#F4F5F0] border border-black/10 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#E32726] text-white mx-auto flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-['Limelight',cursive] text-xl text-[#121212] uppercase tracking-wide">Inquiry Received</h4>
            <p className="text-xs text-[#121212]/70 font-sans">The Visual X brand partnerships team will connect with you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">Brand / Company Name</label>
                <input required type="text" placeholder="e.g. Acme Studio" className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40" />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">Work Email</label>
                <input required type="email" placeholder="contact@acme.com" className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">Collaboration Type</label>
              <select className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors">
                <option>Commercial Content Creation</option>
                <option>Full Brand Campaigning</option>
                <option>Student Talent Hiring & Sourcing</option>
                <option>Pre-Production & Creative Direction</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">Project Scope / Brief</label>
              <textarea rows={3} placeholder="Briefly describe what you'd like to build or create..." className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40" />
            </div>

            <button type="submit" className="w-full py-4 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-[#E32726]/25 inline-flex items-center justify-center gap-2 hover:scale-[1.01] cursor-pointer">
              <span>Send Collaboration Brief</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
