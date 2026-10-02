import React, { useState } from 'react';
import { Target, Compass, Check } from 'lucide-react';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

export const AboutPage: React.FC = () => {
  const [selectedFounder, setSelectedFounder] = useState<number>(0);

  const teamMembers = [
    {
      number: '01',
      name: 'VIJAY',
      role: 'FOUNDER & CREATIVE DIRECTOR',
      headline: 'The creative force behind Visual X.',
      bio: 'Vijay leads the overall creative vision of the company, turning ideas into concepts and concepts into visual experiences. From defining the visual direction of a project to exploring new creative possibilities, he focuses on making sure every piece of work has its own identity.',
      focus: 'Creative Direction · Concept Development · Visual Identity · Creative Strategy',
      placeholderTitle: 'Vijay — Founder & Creative Director',
      imageSrc: '/assets/founder-2.jpg',
    },
    {
      number: '02',
      name: 'JACOB',
      role: 'CO-FOUNDER & OPERATIONS DIRECTOR',
      headline: 'The structure behind the creativity.',
      bio: 'Jacob oversees the operational side of Visual X, making sure projects, people, and processes work together smoothly. He stays involved from the very start of a project, understanding every requirement before the work begins, and continues to oversee it through to completion. From coordinating teams to managing workflows and keeping projects organized, he helps turn creative plans into consistent execution. He manages the crew across every project, keeping everyone aligned, and pays close attention to the smallest details to ensure nothing is overlooked.',
      focus: 'Operations · Team Coordination · Project Management · Workflow',
      placeholderTitle: 'Jacob — Co-Founder & Operations Director',
      imageSrc: '/assets/founder-3.jpg',
    },
    {
      number: '03',
      name: 'NITHISH',
      role: 'CO-FOUNDER & PRODUCTION DIRECTOR',
      headline: 'Where ideas become reality.',
      bio: 'Nithish leads the production side of Visual X, bringing creative concepts into the real world through planning, execution, and production management. He focuses on making sure every project is properly planned, efficiently executed, and delivered to the standard Visual X aims for.',
      focus: 'Production · Planning · Execution · Production Management',
      placeholderTitle: 'Nithish — Co-Founder & Production Director',
      imageSrc: '/assets/founder-4.jpg',
    },
    {
      number: '04',
      name: 'ABHIRAJ',
      role: 'CO-PARTNER & BUSINESS DEVELOPMENT LEAD',
      headline: 'Building opportunities beyond the frame.',
      bio: 'Abhiraj focuses on the business side of Visual X — building relationships, exploring collaborations, connecting with clients, and identifying opportunities for growth. His role is to help Visual X move beyond individual projects and build long-term creative partnerships.',
      focus: 'Business Development · Client Relations · Partnerships · Growth',
      placeholderTitle: 'Abhiraj — Co-Partner & Business Development Lead',
      imageSrc: '/assets/founder-1.jpg',
    },
    {
      number: '05',
      name: 'AZHAR',
      role: 'CO-PARTNER & MEDIA & CONTENT HEAD',
      headline: 'The voice and visual presence of Visual X.',
      bio: 'Azhar leads the media and content direction of Visual X, focusing on how the brand communicates, presents its work, and connects with its audience. From social media content to creative campaigns, he works on building a consistent and recognizable digital presence for Visual X.',
      focus: 'Media · Content Strategy · Social Media · Digital Presence',
      placeholderTitle: 'Azhar — Co-Partner & Media & Content Head',
      imageSrc: '/assets/founder-5.jpg',
    },
  ];

  const studentNeeds = [
    'Practical skills',
    'Real projects',
    'Exposure',
    'Community',
    'Guidance',
    'Opportunities',
  ];

  const journeyMilestones = [
    {
      year: '2024',
      title: 'THE BEGINNING',
      story: 'It was our second year of diploma. Vijay, Jacob, and Nithish — three students with a shared frustration. We saw creators around us struggling to learn photography, videography, editing, and color grading the right way — through scattered tutorials, incomplete guidance, and no real hands-on experience. We had one idea: build a platform where creators don\'t just watch and learn — they do and learn. Learn the skill. Gain the skill. Get the clients. Build the career. That was the vision. Visual X was born from it.',
    },
    {
      year: 'MILESTONE',
      title: 'THE STRUGGLE',
      story: 'Starting something new is never easy — and we learned that the hard way. No resources. No recognition. No one waiting for us. We reached out, pitched ideas, and faced rejection after rejection. But we didn\'t stop. We started small — organizing workshops, helping students in our own college gain real, practical knowledge in multimedia. Every "no" pushed us to get better.',
    },
    {
      year: '2025 — 26',
      title: 'PROVING OURSELVES',
      story: 'The rejections didn\'t stop coming. Neither did we. We kept building, kept refining, kept showing up. Slowly, things started to shift. We organized events within our college — and what started as an idea turned into something people noticed. Our events became some of the most successful the college had seen. Students showed up. Skills were built. Confidence was earned. We had finally proven what we set out to prove — that Visual X wasn\'t just an idea. It worked.',
    },
    {
      year: 'TRANSITION',
      title: 'STEPPING INTO THE REAL WORLD',
      story: 'After college, we stepped outside — and the industry taught us more than we expected. We picked up new skills, faced real-world multimedia challenges, and saw firsthand how many creators were still struggling to find their footing in this space. That\'s when it hit us — this wasn\'t just a college project. This was a real gap in the market. A real problem worth solving, seriously and at scale.',
    },
    {
      year: 'TODAY',
      title: 'VISUAL X GOES LIVE',
      story: 'Three years of learning. Three years of rejection, growth, and small wins that built into something bigger. Now, five people. One shared ambition. And this website — the platform we set out to build back in 2024 — is finally here. This is just the beginning of what Visual X is meant to become. LEARN. CREATE. GROW. THAT\'S THE VISUAL X JOURNEY.',
    },
  ];

  return (
    <div className="bg-[#121212] text-[#e2e1d3] min-h-screen py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto space-y-24">
      {/* 1. INTRO / WE ARE VISUAL X */}
      <section id="what-is-vx" className="scroll-mt-28 text-center max-w-4xl mx-auto space-y-6 pt-10">
        <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
          INTRO · WE ARE VISUAL X
        </span>
        <h1 className="font-['Anton',sans-serif] text-[clamp(2.5rem,6vw,5.5rem)] text-[#e2e1d3] tracking-tight uppercase leading-none">
          WE ARE VISUAL X. <br />
          <span className="text-[#E32726]">A CREATIVE TEAM BUILT TO TURN IDEAS INTO IMPACT.</span>
        </h1>
        <p className="text-base sm:text-lg text-[#e2e1d3]/80 max-w-3xl mx-auto leading-relaxed font-sans">
          Visual X is a creative media studio driven by curiosity, creativity, and the desire to create something different.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left pt-6 max-w-3xl mx-auto font-sans">
          <div className="bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-7 space-y-3 shadow-2xl">
            <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed">
              We bring together video, photography, graphic design, editing, and storytelling to transform ideas into visuals that connect with people.
            </p>
            <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed">
              We believe great work isn't created by simply following trends. It's created by learning, experimenting, collaborating, and constantly pushing what's possible.
            </p>
          </div>
          <div className="bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-7 flex flex-col justify-between space-y-4 shadow-2xl">
            <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed">
              From a single frame to an entire campaign, we put our ideas, skills, and passion into every project we take on.
            </p>
            <div className="p-4 rounded-xl bg-[#121212] border border-[#e2e1d3]/10">
              <span className="font-['Anton',sans-serif] text-sm text-[#E32726] tracking-widest uppercase block">
                LEARN. CREATE. GROW.
              </span>
              <p className="text-xs text-[#e2e1d3]/60 mt-1 italic font-sans">
                That's more than our tagline. It's how we work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY VISUAL X? */}
      <section id="why-vx" className="scroll-mt-28 bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-14 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">
              Why Visual X?
            </span>
            <h2 className="font-['Anton',sans-serif] text-3xl sm:text-4xl text-[#e2e1d3] uppercase tracking-tight">
              Because Talent Needs Opportunity.
            </h2>
            <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed font-sans">
              There are millions of creative students with great ideas and potential. But learning alone isn't enough.
            </p>

            <div className="space-y-2 pt-1">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#e2e1d3]">
                Students Need:
              </h4>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {studentNeeds.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-[#e2e1d3]/80 font-sans">
                    <span className="w-4 h-4 rounded-full bg-[#E32726]/20 text-[#E32726] flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#e2e1d3]/70 pt-4 border-t border-[#e2e1d3]/15 font-sans">
              Visual X brings these things together. We don't want students to simply complete a course. <strong className="text-white">We want them to create something.</strong>
            </p>
          </div>

          <div>
            <ImagePlaceholder
              title="Creative Mentorship & Opportunity Lab"
              subtitle="Hands-on student review & real-world client briefing"
              aspect="16/9"
              theme="dark"
              imageSrc="/assets/about-lab.jpg"
              className="rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div id="mission" className="scroll-mt-28 bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-10 space-y-4 shadow-2xl">
          <div className="w-10 h-10 rounded-xl bg-[#121212] border border-[#e2e1d3]/20 text-[#E32726] flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">
            Our Mission
          </span>
          <h3 className="font-['Anton',sans-serif] text-2xl text-[#e2e1d3] uppercase tracking-tight">
            To Empower the Next Generation of Creators.
          </h3>
          <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed font-sans">
            Our mission is to help students discover their creativity, develop practical skills, and find opportunities to grow. We want to create a generation that doesn't just consume content — <strong className="text-white">but creates it.</strong>
          </p>
        </div>

        <div id="vision" className="scroll-mt-28 bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-10 space-y-4 shadow-2xl">
          <div className="w-10 h-10 rounded-xl bg-[#121212] border border-[#e2e1d3]/20 text-white flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">
            Our Vision
          </span>
          <h3 className="font-['Anton',sans-serif] text-2xl text-[#e2e1d3] uppercase tracking-tight">
            Building a Global Creative Community.
          </h3>
          <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed font-sans">
            Our vision is to build a powerful ecosystem where students, creators, mentors, and brands can learn, collaborate, and grow together. Visual X aims to become a platform where creativity creates opportunities.
          </p>
        </div>
      </section>

      {/* 4. MEET THE TEAM */}
      <section id="team" className="scroll-mt-28 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-[#E32726] font-mono font-bold text-xs uppercase tracking-widest block">
            ABOUT US · THE PEOPLE BEHIND THE VISION
          </span>
          <h2 className="font-['Anton',sans-serif] text-3xl sm:text-5xl text-[#e2e1d3] uppercase tracking-tight">
            MEET VISUAL X.
          </h2>
          <p className="text-sm sm:text-base text-[#e2e1d3]/80 leading-relaxed font-sans">
            Visual X isn't built by one person. It is built by five individuals with different strengths, different perspectives, and one shared ambition — <strong className="text-white">to create work that stands out.</strong>
          </p>
          <p className="text-xs sm:text-sm text-[#e2e1d3]/60 leading-relaxed font-sans">
            Every project we take on is a collaboration between creative thinking, strategic planning, production, business, media, and storytelling. We don't believe that great work comes from working alone. It comes from bringing the right people together.
          </p>
          <div className="pt-2">
            <span className="font-['Anton',sans-serif] text-sm tracking-widest text-[#E32726] uppercase">
              FIVE MINDS. ONE VISION.
            </span>
          </div>
        </div>

        {/* 5 Founder Selector Row */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {teamMembers.map((member, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedFounder(idx)}
              className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                selectedFounder === idx
                  ? 'bg-[#E32726] text-white shadow-lg shadow-[#E32726]/30'
                  : 'bg-[#181818] border border-[#e2e1d3]/15 text-[#e2e1d3]/70 hover:text-white hover:border-[#e2e1d3]/40'
              }`}
            >
              <span>{member.number} // {member.name}</span>
            </button>
          ))}
        </div>

        {/* Selected Founder Feature Panel */}
        <div className="bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <ImagePlaceholder
                title={teamMembers[selectedFounder].placeholderTitle}
                subtitle="Official portrait photograph"
                aspect="4/5"
                theme="dark"
                imageSrc={teamMembers[selectedFounder].imageSrc}
                className="rounded-2xl"
              />
            </div>

            <div className="lg:col-span-7 space-y-5 font-sans">
              <span className="text-xl font-['Anton',sans-serif] tracking-wide text-[#E32726] block">
                {teamMembers[selectedFounder].number} — {teamMembers[selectedFounder].name}
              </span>
              <h3 className="font-['Anton',sans-serif] text-2xl sm:text-4xl text-[#e2e1d3] uppercase tracking-tight">
                {teamMembers[selectedFounder].role}
              </h3>
              <p className="text-xs sm:text-sm text-[#e2e1d3]/90 italic font-medium">
                "{teamMembers[selectedFounder].headline}"
              </p>
              <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed">
                {teamMembers[selectedFounder].bio}
              </p>
              <div className="p-4 rounded-xl bg-[#121212] border-l-4 border-[#E32726] space-y-1">
                <span className="font-mono font-bold text-[10px] uppercase tracking-widest text-[#E32726] block">
                  Focus:
                </span>
                <span className="text-xs font-semibold text-[#e2e1d3] leading-relaxed">
                  {teamMembers[selectedFounder].focus}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MORE THAN A TEAM. WE'RE A CREATIVE SYSTEM. */}
      <section className="bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-12 space-y-8 shadow-2xl">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono font-bold text-[#E32726] uppercase tracking-widest block">
            COLLABORATIVE ARCHITECTURE
          </span>
          <h3 className="font-['Anton',sans-serif] text-2xl sm:text-4xl text-[#e2e1d3] uppercase tracking-tight">
            MORE THAN A TEAM. <br />
            <span className="text-[#E32726]">WE'RE A CREATIVE SYSTEM.</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#e2e1d3]/70 font-sans">
            Every member brings something different to the table.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-[#121212] border border-[#e2e1d3]/10 rounded-2xl p-6 text-center space-y-2">
            <span className="font-['Anton',sans-serif] text-sm text-[#E32726] tracking-widest uppercase block">
              CREATIVE.
            </span>
            <p className="text-xs text-[#e2e1d3]/70 font-sans">Ideas that define the vision.</p>
          </div>
          <div className="bg-[#121212] border border-[#e2e1d3]/10 rounded-2xl p-6 text-center space-y-2">
            <span className="font-['Anton',sans-serif] text-sm text-[#E32726] tracking-widest uppercase block">
              OPERATIONS.
            </span>
            <p className="text-xs text-[#e2e1d3]/70 font-sans">Systems that keep everything moving.</p>
          </div>
          <div className="bg-[#121212] border border-[#e2e1d3]/10 rounded-2xl p-6 text-center space-y-2">
            <span className="font-['Anton',sans-serif] text-sm text-[#E32726] tracking-widest uppercase block">
              PRODUCTION.
            </span>
            <p className="text-xs text-[#e2e1d3]/70 font-sans">Execution that turns ideas into reality.</p>
          </div>
          <div className="bg-[#121212] border border-[#e2e1d3]/10 rounded-2xl p-6 text-center space-y-2">
            <span className="font-['Anton',sans-serif] text-sm text-[#E32726] tracking-widest uppercase block">
              BUSINESS.
            </span>
            <p className="text-xs text-[#e2e1d3]/70 font-sans">Connections that create opportunities.</p>
          </div>
          <div className="bg-[#121212] border border-[#e2e1d3]/10 rounded-2xl p-6 text-center space-y-2">
            <span className="font-['Anton',sans-serif] text-sm text-[#E32726] tracking-widest uppercase block">
              MEDIA.
            </span>
            <p className="text-xs text-[#e2e1d3]/70 font-sans">Content that tells our story.</p>
          </div>
        </div>

        <p className="text-center text-xs font-mono font-semibold text-[#e2e1d3]/50 uppercase tracking-wider">
          Together, these roles create the foundation of Visual X.
        </p>
      </section>

      {/* 6. HOW WE WORK / BUILT TOGETHER */}
      <section className="bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-12 space-y-8 shadow-2xl">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono font-bold text-[#E32726] uppercase tracking-widest block">
            HOW WE WORK
          </span>
          <h3 className="font-['Anton',sans-serif] text-2xl sm:text-4xl text-[#e2e1d3] uppercase tracking-tight">
            ONE IDEA. FIVE PERSPECTIVES.
          </h3>
          <p className="text-xs sm:text-sm text-[#e2e1d3]/70 font-sans">
            A project at Visual X doesn't simply move from one person to another. It moves through collaboration.
          </p>
        </div>

        {/* Collaboration Pipeline */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-4 max-w-4xl mx-auto">
          {['IDEA', 'STRATEGY', 'CREATIVE', 'PRODUCTION', 'CONTENT', 'IMPACT'].map((stage, idx, arr) => (
            <React.Fragment key={stage}>
              <div className="px-4 py-2.5 rounded-xl bg-[#121212] border border-[#e2e1d3]/15 text-[#e2e1d3] font-['Anton',sans-serif] text-xs sm:text-sm tracking-wider uppercase">
                {stage}
              </div>
              {idx < arr.length - 1 && (
                <span className="text-[#E32726] font-bold text-sm">→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="max-w-2xl mx-auto text-center space-y-1 text-xs text-[#e2e1d3]/60 font-sans">
          <p>Every stage is connected.</p>
          <p>Every perspective matters.</p>
          <p>Every project is a reflection of the team behind it.</p>
        </div>

        {/* BUILT TOGETHER */}
        <div className="pt-6 border-t border-[#e2e1d3]/10 max-w-2xl mx-auto text-center space-y-3 font-sans">
          <h4 className="font-['Anton',sans-serif] text-xl text-[#e2e1d3] tracking-wide uppercase">
            BUILT TOGETHER.
          </h4>
          <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed">
            We are still learning. We are still experimenting. We are still building. And that's exactly what makes Visual X what it is.
          </p>
          <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed">
            We believe every project teaches us something new, every challenge pushes us further, and every creation gives us another reason to keep going.
          </p>
          <div className="pt-2">
            <span className="font-['Anton',sans-serif] text-base text-[#E32726] tracking-widest block">
              LEARN. CREATE. GROW.
            </span>
            <span className="font-mono text-[#e2e1d3]/70 text-xs tracking-wider uppercase mt-1 block">
              THAT'S VISUAL X.
            </span>
          </div>
        </div>
      </section>

      {/* 7. THE JOURNEY (THREE YEARS. ONE VISION.) */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[#E32726] font-mono font-bold text-xs uppercase tracking-widest block">
            THE JOURNEY
          </span>
          <h2 className="font-['Anton',sans-serif] text-3xl sm:text-4xl text-[#e2e1d3] uppercase tracking-tight">
            THREE YEARS. ONE VISION.
          </h2>
          <p className="text-xs sm:text-sm text-[#e2e1d3]/70 font-sans">
            Every idea starts somewhere. Ours started in a classroom.
          </p>
        </div>

        <div className="space-y-4">
          {journeyMilestones.map((m, i) => (
            <div
              key={i}
              className="bg-[#181818] border border-[#e2e1d3]/15 rounded-2xl p-6 space-y-2 hover:border-[#E32726] transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#121212] text-[#E32726] border border-[#e2e1d3]/20">
                  {m.year}
                </span>
                <h4 className="font-['Anton',sans-serif] text-lg text-[#e2e1d3] uppercase tracking-wide">{m.title}</h4>
              </div>
              <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed font-sans">{m.story}</p>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <span className="font-['Anton',sans-serif] text-xl text-[#E32726] tracking-widest block uppercase">
            LEARN. CREATE. GROW.
          </span>
          <span className="font-mono text-[#e2e1d3]/60 text-xs tracking-wider uppercase mt-1 block">
            THAT'S THE VISUAL X JOURNEY.
          </span>
        </div>
      </section>
    </div>
  );
};
