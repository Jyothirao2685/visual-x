import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

export const HomePage: React.FC = () => {
  // Founder active state for Section 3 ("Five Minds. One Vision.")
  const [activeFounder, setActiveFounder] = useState(0); // 01 Vijay

  // Carousel indexes and filters
  const [whatWeDoIndex, setWhatWeDoIndex] = useState(0);
  const [activeProgramFilter, setActiveProgramFilter] = useState('All');
  const [activeJourneyFilter, setActiveJourneyFilter] = useState('2024 — THE BEGINNING');
  const [hoveredCapability, setHoveredCapability] = useState<number | null>(null);

  const founders = [
    {
      id: 0,
      number: '01',
      name: 'VIJAY',
      role: 'FOUNDER & CREATIVE DIRECTOR',
      headline: 'The creative force behind Visual X.',
      bio: 'Vijay leads the overall creative vision of the company, turning ideas into concepts and concepts into visual experiences. From defining the visual direction of a project to exploring new creative possibilities, he focuses on making sure every piece of work has its own identity.',
      focus: 'Creative Direction · Concept Development · Visual Identity · Creative Strategy',
      imageSrc: '/assets/founder-2.jpg',
    },
    {
      id: 1,
      number: '02',
      name: 'JACOB',
      role: 'CO-FOUNDER & OPERATIONS DIRECTOR',
      headline: 'The structure behind the creativity.',
      bio: 'Jacob oversees the operational side of Visual X, making sure projects, people, and processes work together smoothly. He stays involved from the very start of a project, understanding every requirement before the work begins, and continues to oversee it through to completion. From coordinating teams to managing workflows and keeping projects organized, he helps turn creative plans into consistent execution. He manages the crew across every project, keeping everyone aligned, and pays close attention to the smallest details to ensure nothing is overlooked.',
      focus: 'Operations · Team Coordination · Project Management · Workflow',
      imageSrc: '/assets/founder-3.jpg',
    },
    {
      id: 2,
      number: '03',
      name: 'NITHISH',
      role: 'CO-FOUNDER & PRODUCTION DIRECTOR',
      headline: 'Where ideas become reality.',
      bio: 'Nithish leads the production side of Visual X, bringing creative concepts into the real world through planning, execution, and production management. He focuses on making sure every project is properly planned, efficiently executed, and delivered to the standard Visual X aims for.',
      focus: 'Production · Planning · Execution · Production Management',
      imageSrc: '/assets/founder-4.jpg',
    },
    {
      id: 3,
      number: '04',
      name: 'ABHIRAJ',
      role: 'CO-PARTNER & BUSINESS DEVELOPMENT LEAD',
      headline: 'Building opportunities beyond the frame.',
      bio: 'Abhiraj focuses on the business side of Visual X — building relationships, exploring collaborations, connecting with clients, and identifying opportunities for growth. His role is to help Visual X move beyond individual projects and build long-term creative partnerships.',
      focus: 'Business Development · Client Relations · Partnerships · Growth',
      imageSrc: '/assets/founder-1.jpg',
    },
    {
      id: 4,
      number: '05',
      name: 'AZHAR',
      role: 'CO-PARTNER & MEDIA & CONTENT HEAD',
      headline: 'The voice and visual presence of Visual X.',
      bio: 'Azhar leads the media and content direction of Visual X, focusing on how the brand communicates, presents its work, and connects with its audience. From social media content to creative campaigns, he works on building a consistent and recognizable digital presence for Visual X.',
      focus: 'Media · Content Strategy · Social Media · Digital Presence',
      imageSrc: '/assets/founder-5.jpg',
    },
  ];

  const whatWeDoCards = [
    {
      index: '01',
      category: 'FOR STUDENTS',
      title: 'Practical Skills & Projects',
      description: 'Learn skills, build real projects, and showcase your talent with hands-on studio mentorship.',
      link: '/student',
      aspect: '16/9' as const,
      placeholder: 'Student Workspace & Editing Session',
      imageSrc: '/assets/what-students.jpg',
    },
    {
      index: '02',
      category: 'FOR BRANDS',
      title: 'Creative Collaboration',
      description: 'Collaborate with the next generation of creative talent for high-impact commercial campaigns.',
      link: '/brands',
      aspect: '16/9' as const,
      placeholder: 'Brand Campaign Shoot & Production',
      imageSrc: '/assets/what-brands.jpg',
    },
    {
      index: '03',
      category: 'FOR CREATORS',
      title: 'Tools & Masterclasses',
      description: 'Explore structured courses and master Adobe Premiere Pro, color grading, lighting, and AI tools.',
      link: '/courses',
      aspect: '16/9' as const,
      placeholder: 'Masterclass Suite & Studio Lighting',
      imageSrc: '/assets/what-creators.jpg',
    },
  ];

  const capabilities = [
    {
      index: '01',
      title: 'Pre-Production & Creative Direction',
      tools: 'Concept Art · Scripting · Storyboarding · Shot Planning',
      imageSrc: '/assets/showcase-1.jpg',
      category: 'Video Editing',
    },
    {
      index: '02',
      title: 'Cinema Editing & Color Grading',
      tools: 'Adobe Premiere Pro · DaVinci Resolve · LUT Engineering',
      imageSrc: '/assets/prog-editing.jpg',
      category: 'Premiere Pro',
    },
    {
      index: '03',
      title: 'Motion Graphics & Visual Effects',
      tools: 'Adobe After Effects · Compositing · Title Systems',
      imageSrc: '/assets/showcase-2.jpg',
      category: 'Video Editing',
    },
    {
      index: '04',
      title: 'Visual Identity & Graphic Design',
      tools: 'Adobe Photoshop · Illustrator · Editorial Typography',
      imageSrc: '/assets/prog-design.jpg',
      category: 'Graphic Designing',
    },
    {
      index: '05',
      title: 'Audio Architecture & Sound Design',
      tools: 'Adobe Audition · SFX Foley · Spatial Mixing',
      imageSrc: '/assets/showcase-3.jpg',
      category: 'Audio',
    },
    {
      index: '06',
      title: 'AI Assisted Studio Pipelines',
      tools: 'Generative Storyboards · Midjourney · Prompt Engineering',
      imageSrc: '/assets/showcase-4.jpg',
      category: 'All',
    },
  ];

  const journeyStories: Record<string, { title: string; story: string; quote: string; aspect: '16/9'; imageSrc: string }> = {
    '2024 — THE BEGINNING': {
      title: 'Ours started in a classroom.',
      story: "It was our second year of diploma. Vijay, Jacob, and Nithish — three students with a shared frustration. We saw creators around us struggling to learn photography, videography, editing, and color grading the right way — through scattered tutorials, incomplete guidance, and no real hands-on experience. We had one idea: build a platform where creators don't just watch and learn — they do and learn. A space for practical, hands-on sessions. A space where creators could learn faster, build real skills, and eventually connect with real clients.",
      quote: 'Learn the skill. Gain the skill. Get the clients. Build the career. That was the vision. Visual X was born from it.',
      aspect: '16/9',
      imageSrc: '/assets/journey-1.jpg',
    },
    'THE STRUGGLE': {
      title: 'No resources. No recognition. No one waiting for us.',
      story: 'Starting something new is never easy — and we learned that the hard way. No resources. No recognition. No one waiting for us. We reached out, pitched ideas, and faced rejection after rejection. But we didn\'t stop. We started small — organizing workshops, helping students in our own college gain real, practical knowledge in multimedia.',
      quote: 'Every "no" pushed us to get better.',
      aspect: '16/9',
      imageSrc: '/assets/journey-2.jpg',
    },
    '2025 — 26 PROVING OURSELVES': {
      title: 'What started as an idea turned into something people noticed.',
      story: 'The rejections didn\'t stop coming. Neither did we. We kept building, kept refining, kept showing up. Slowly, things started to shift. We organized events within our college — and what started as an idea turned into something people noticed. Our events became some of the most successful the college had seen. Students showed up. Skills were built. Confidence was earned.',
      quote: 'We had finally proven what we set out to prove — that Visual X wasn\'t just an idea. It worked.',
      aspect: '16/9',
      imageSrc: '/assets/journey-3.jpg',
    },
    'STEPPING INTO THE REAL WORLD': {
      title: 'A real problem worth solving, seriously and at scale.',
      story: 'After college, we stepped outside — and the industry taught us more than we expected. We picked up new skills, faced real-world multimedia challenges, and saw firsthand how many creators were still struggling to find their footing in this space. That\'s when it hit us — this wasn\'t just a college project. This was a real gap in the market.',
      quote: 'A real gap in the market. A real problem worth solving, seriously and at scale.',
      aspect: '16/9',
      imageSrc: '/assets/journey-4.jpg',
    },
    'TODAY — VISUAL X GOES LIVE': {
      title: 'Three years of learning, rejection, growth, and small wins.',
      story: 'Three years of learning. Three years of rejection, growth, and small wins that built into something bigger. Now, five people. One shared ambition. And this website — the platform we set out to build back in 2024 — is finally here. This is just the beginning of what Visual X is meant to become.',
      quote: 'LEARN. CREATE. GROW. THAT\'S THE VISUAL X JOURNEY.',
      aspect: '16/9',
      imageSrc: '/assets/journey-5.jpg',
    },
  };

  const filteredCapabilities = capabilities.filter(
    (cap) => activeProgramFilter === 'All' || cap.category === activeProgramFilter
  );

  const currentFounder = founders[activeFounder];

  return (
    <div className="bg-[#121212] text-[#e2e1d3] selection:bg-[#E32726] selection:text-white">
      {/* =========================================================================
          SECTION 1: HERO SECTION (Cinematic Editorial Header)
          ========================================================================= */}
      <section className="relative min-h-[92vh] flex flex-col justify-between pt-36 pb-20 px-6 sm:px-12 lg:px-16 overflow-hidden">
        {/* Ambient Crimson Glow from 412.digital */}
        <div
          id="hero-glow"
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[750px] h-[500px] sm:h-[750px] bg-[#E32726] rounded-full blur-[160px] opacity-20 pointer-events-none -z-10"
        />

        <div className="max-w-6xl mx-auto w-full text-center space-y-8 z-10">
          {/* Studio Dispatch Slate Tag (Clean Editorial Style) */}
          <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-[#e2e1d3]/20 bg-[#181818]/90 backdrop-blur-md text-xs font-mono tracking-wider text-[#e2e1d3] rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#E32726] animate-pulse" />
            <span className="text-[#E32726] font-bold uppercase">DISPATCH // 01</span>
            <span className="text-[#e2e1d3]/30">|</span>
            <span className="text-[#e2e1d3]">Welcome to the Visual X Community +</span>
            <span className="hidden md:inline text-[#e2e1d3]/60 text-[11px]">· A creative space for students and creators</span>
            <Link
              to="/connect#community"
              className="text-[#E32726] hover:text-white font-bold ml-1 transition-colors"
            >
              [JOIN]
            </Link>
          </div>

          {/* Huge Anton Headline matching 412.digital */}
          <div className="overflow-hidden">
            <h1 className="font-['Anton',sans-serif] text-[clamp(2.75rem,8.5vw,7.8rem)] uppercase leading-[0.88] tracking-tight text-[#e2e1d3]">
              WE TURN IDEAS <br />
              <span className="text-[#E32726]">INTO VISUALS.</span>
            </h1>
          </div>

          {/* Lead Copy in Editorial Inter */}
          <div className="space-y-3 max-w-3xl mx-auto text-left sm:text-center">
            <p className="text-base sm:text-lg text-[#e2e1d3] font-medium leading-relaxed">
              Visual X is a creative media studio where ideas become powerful visual experiences.
            </p>
            <p className="text-xs sm:text-sm text-[#e2e1d3]/70 leading-relaxed font-sans">
              We combine creative direction, visual storytelling, design, photography, videography, and digital content to create work that captures attention and leaves an impression.
            </p>
            <p className="text-xs sm:text-sm text-[#e2e1d3]/60 leading-relaxed font-sans">
              From a simple concept to a complete visual identity, we bring ideas to life with creativity, purpose, and attention to detail.
            </p>
          </div>

          {/* Tagline & Architectural Action Buttons */}
          <div className="pt-4 flex flex-col items-center gap-4">
            <span className="font-['Anton',sans-serif] text-sm tracking-widest text-[#E32726] uppercase">
              LEARN. CREATE. GROW.
            </span>
            <div className="flex flex-wrap justify-center gap-4 font-mono text-xs uppercase tracking-wider">
              <Link
                to="/student?tab=register"
                className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#E32726] hover:bg-[#c9201f] text-white font-bold rounded-full transition-all shadow-lg shadow-[#E32726]/30 hover:scale-105"
              >
                <span>Join Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#intro"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/5 hover:bg-white/10 text-[#e2e1d3] font-bold rounded-full transition-all border border-[#e2e1d3]/20"
              >
                <span>About Visual X</span>
              </a>
            </div>
          </div>
        </div>

        {/* Hero Media Frame with Film Corner Geometry */}
        <div className="mt-14 max-w-6xl mx-auto w-full relative z-10">
          <div className="border border-[#e2e1d3]/15 rounded-3xl p-2 sm:p-3 bg-[#181818]/60 backdrop-blur-sm">
            <ImagePlaceholder
              title="Creators Community & Studio Sessions"
              subtitle="Hero crowd photo frame / hands-on multimedia workshop"
              aspect="21/9"
              theme="dark"
              imageSrc="/assets/hero-media.jpg"
              className="rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: THE NETWORK (Continuous Editorial Statistics Strip)
          ========================================================================= */}
      <section className="border-y border-[#e2e1d3]/15 bg-[#141414] py-8 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#e2e1d3]/10">
          {[
            { metric: '500+', label: 'Students Trained' },
            { metric: '80+', label: 'Creative Workshops' },
            { metric: '50+', label: 'Brand Campaigns' },
            { metric: '12+', label: 'Creative Disciplines' },
            { metric: '05', label: 'Core Studio Leads' },
          ].map((item, idx) => (
            <div key={idx} className="p-6 text-center group">
              <span className="block font-['Anton',sans-serif] text-4xl sm:text-5xl text-[#e2e1d3] group-hover:text-[#E32726] transition-colors tracking-tight">
                {item.metric}
              </span>
              <span className="block text-[11px] font-mono uppercase tracking-widest text-[#e2e1d3]/50 mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: INTRO / MANIFESTO (Editorial Brutalist Callout)
          ========================================================================= */}
      <section id="intro" className="py-24 px-6 sm:px-12 lg:px-16 max-w-6xl mx-auto space-y-12">
        <div className="space-y-4 text-center sm:text-left">
          <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
            INTRO
          </span>
          <h2 className="font-['Anton',sans-serif] text-[clamp(2rem,5vw,4.5rem)] text-[#e2e1d3] uppercase tracking-tight leading-[0.95]">
            WE ARE VISUAL X. <br />
            <span className="text-[#E32726]">A CREATIVE TEAM BUILT TO TURN IDEAS INTO IMPACT.</span>
          </h2>
          <span className="font-['Caveat',cursive] text-[clamp(1.5rem,3.5vw,2.5rem)] text-[#e2e1d3]/90 normal-case block">
            where curiosity meets pre-production mastery
          </span>
          <p className="text-base sm:text-xl text-[#e2e1d3]/90 max-w-4xl leading-relaxed font-sans">
            Visual X is a creative media studio driven by curiosity, creativity, and the desire to create something different.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="space-y-4 font-sans text-sm text-[#e2e1d3]/80 leading-relaxed">
            <p>
              We bring together video, photography, graphic design, editing, and storytelling to transform ideas into visuals that connect with people.
            </p>
            <p>
              We believe great work isn't created by simply following trends. It's created by learning, experimenting, collaborating, and constantly pushing what's possible.
            </p>
          </div>
          <div className="space-y-4 font-sans text-sm text-[#e2e1d3]/80 leading-relaxed border-t md:border-t-0 md:border-l border-[#e2e1d3]/15 pt-6 md:pt-0 md:pl-8 flex flex-col justify-between">
            <p>
              From a single frame to an entire campaign, we put our ideas, skills, and passion into every project we take on.
            </p>
            <div className="p-5 rounded-2xl bg-[#121212] border border-[#e2e1d3]/10">
              <span className="block font-['Anton',sans-serif] text-base text-[#E32726] tracking-widest uppercase">
                LEARN. CREATE. GROW.
              </span>
              <p className="text-xs text-[#e2e1d3]/60 mt-1 italic font-sans">
                "That's more than our tagline. It's how we work."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: THE FIVE MINDS (Magazine Editorial Director Spread)
          ========================================================================= */}
      <section className="py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto border-t border-[#e2e1d3]/15">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
            ABOUT US · THE PEOPLE BEHIND THE VISION
          </span>
          <h2 className="font-['Anton',sans-serif] text-[clamp(2.25rem,5vw,4.5rem)] text-[#e2e1d3] uppercase tracking-tight leading-none">
            MEET VISUAL X.
          </h2>
          <p className="text-sm sm:text-base text-[#e2e1d3]/80 leading-relaxed font-sans">
            Visual X isn't built by one person. It is built by five individuals with different strengths, different perspectives, and one shared ambition — <strong className="text-white">to create work that stands out.</strong>
          </p>
          <div className="pt-2">
            <span className="font-['Anton',sans-serif] text-sm tracking-widest text-[#E32726] uppercase">
              FIVE MINDS. ONE VISION.
            </span>
          </div>
        </div>

        {/* Director Navigation Strip */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {founders.map((f, idx) => (
            <button
              key={f.id}
              onClick={() => setActiveFounder(idx)}
              className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeFounder === idx
                  ? 'bg-[#E32726] text-white shadow-lg shadow-[#E32726]/30'
                  : 'bg-[#181818] border border-[#e2e1d3]/15 text-[#e2e1d3]/70 hover:text-white hover:border-[#e2e1d3]/40'
              }`}
            >
              <span>{f.number} // {f.name}</span>
            </button>
          ))}
        </div>

        {/* Widescreen Magazine Director Showcase */}
        <div className="bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-14 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Portrait Frame */}
            <div className="lg:col-span-5">
              <div className="relative border border-[#e2e1d3]/20 rounded-2xl overflow-hidden p-2 bg-[#121212]">
                <ImagePlaceholder
                  title={currentFounder.name}
                  subtitle={currentFounder.role}
                  aspect="4/5"
                  theme="dark"
                  imageSrc={currentFounder.imageSrc}
                  className="rounded-xl"
                />
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded border border-[#e2e1d3]/20">
                  <span className="font-mono text-xs text-[#E32726] font-bold">DIR // {currentFounder.number}</span>
                </div>
              </div>
            </div>

            {/* Director Bio & Editorial Credits */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">
                  {currentFounder.number} — {currentFounder.role}
                </span>
                <h3 className="font-['Anton',sans-serif] text-4xl sm:text-6xl text-[#e2e1d3] tracking-tight uppercase mt-1">
                  {currentFounder.name}
                </h3>
              </div>

              <blockquote className="text-lg sm:text-xl font-['Caveat',cursive] text-[#e2e1d3] border-l-2 border-[#E32726] pl-4">
                "{currentFounder.headline}"
              </blockquote>

              <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed font-sans">
                {currentFounder.bio}
              </p>

              <div className="pt-4 border-t border-[#e2e1d3]/10 space-y-1">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E32726] block">
                  Key Focus Disciplines:
                </span>
                <p className="text-xs font-mono text-[#e2e1d3]/70">
                  {currentFounder.focus}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: PRODUCTION PARTNERS (Film Credits Style Marquee Strip)
          ========================================================================= */}
      <section className="py-12 border-y border-[#e2e1d3]/15 bg-[#141414]">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#E32726]">
            CREATIVE COLLABORATORS:
          </span>

          <div className="flex flex-wrap items-center gap-6 sm:gap-12">
            {[
              { name: 'STUDIO X', credit: 'BRAND FILM' },
              { name: 'MONOLITH', credit: 'PRE-PRODUCTION' },
              { name: 'NEO MEDIA', credit: 'MOTION IDENTITY' },
              { name: 'PULSE FILMS', credit: 'COMMERCIAL' },
              { name: 'APEX VISION', credit: 'DOCUMENTARY' },
            ].map((p, idx) => (
              <div key={idx} className="flex items-center gap-2 group cursor-pointer">
                <span className="font-['Anton',sans-serif] text-lg sm:text-xl text-[#e2e1d3]/80 group-hover:text-white transition-colors tracking-wide">
                  {p.name}
                </span>
                <span className="font-mono text-[9px] text-[#e2e1d3]/40 tracking-widest">
                  [{p.credit}]
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: WHAT WE DO (Brutalist Editorial Pillars)
          ========================================================================= */}
      <section className="py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block mb-1">
              PILLARS
            </span>
            <h2 className="font-['Anton',sans-serif] text-3xl sm:text-5xl uppercase tracking-tight text-[#e2e1d3]">
              What We Do at Visual X
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setWhatWeDoIndex(Math.max(0, whatWeDoIndex - 1))}
              className="w-10 h-10 rounded-full border border-[#e2e1d3]/20 flex items-center justify-center hover:border-[#E32726] hover:text-[#E32726] text-[#e2e1d3] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setWhatWeDoIndex(Math.min(whatWeDoCards.length - 1, whatWeDoIndex + 1))}
              className="w-10 h-10 rounded-full border border-[#e2e1d3]/20 flex items-center justify-center hover:border-[#E32726] hover:text-[#E32726] text-[#e2e1d3] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {whatWeDoCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl overflow-hidden hover:border-[#E32726] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="p-3">
                  <ImagePlaceholder
                    title={card.placeholder}
                    aspect={card.aspect}
                    theme="dark"
                    imageSrc={card.imageSrc}
                    className="rounded-2xl"
                  />
                </div>

                <div className="p-6 pt-2 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest">
                      {card.index} // {card.category}
                    </span>
                  </div>
                  <h3 className="font-['Anton',sans-serif] text-2xl text-[#e2e1d3] tracking-wide uppercase group-hover:text-[#E32726] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#e2e1d3]/70 leading-relaxed font-sans">
                    {card.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to={card.link}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#e2e1d3] hover:text-[#E32726] uppercase tracking-wider transition-colors"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: CAPABILITIES & SOFTWARE STACK (Interactive 412.digital hover stack)
          ========================================================================= */}
      <section className="py-24 px-6 sm:px-12 lg:px-16 border-t border-[#e2e1d3]/15 bg-[#141414]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block mb-1">
                PRE-PRODUCTION & EDUCATION STACK
              </span>
              <h2 className="font-['Anton',sans-serif] text-[clamp(2rem,5vw,4.5rem)] uppercase tracking-tight text-[#e2e1d3] leading-none">
                Capabilities & Software
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Video Editing', 'Graphic Designing', 'Audio', 'Premiere Pro'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveProgramFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    activeProgramFilter === filter
                      ? 'bg-[#E32726] text-white shadow-md shadow-[#E32726]/30'
                      : 'bg-white/5 border border-[#e2e1d3]/15 text-[#e2e1d3]/70 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Editorial Hover List with Preview Reveal */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
            <div className="lg:col-span-8">
              <ul className="flex flex-col group/list border-t border-[#e2e1d3]/15">
                {filteredCapabilities.map((cap, idx) => (
                  <li
                    key={cap.title}
                    onMouseEnter={() => setHoveredCapability(idx)}
                    onMouseLeave={() => setHoveredCapability(null)}
                    className="group/item border-b border-[#e2e1d3]/15 py-6 flex flex-col sm:flex-row sm:items-center justify-between cursor-pointer transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-[#E32726]">
                        {cap.index}
                      </span>
                      <span className="font-['Anton',sans-serif] text-xl sm:text-2xl uppercase tracking-tight text-[#e2e1d3] transition-opacity duration-300 md:group-hover/list:opacity-25 md:group-hover/item:!opacity-100 group-hover/item:text-[#E32726]">
                        {cap.title}
                      </span>
                    </div>

                    <span className="text-xs font-mono text-[#e2e1d3]/50 sm:text-right mt-1 sm:mt-0 transition-opacity duration-300 md:group-hover/list:opacity-25 md:group-hover/item:!opacity-100">
                      {cap.tools}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Side Floating Preview Frame */}
            <div className="lg:col-span-4">
              <div className="border border-[#e2e1d3]/15 rounded-3xl p-3 bg-[#181818]">
                <ImagePlaceholder
                  title={
                    hoveredCapability !== null && filteredCapabilities[hoveredCapability]
                      ? filteredCapabilities[hoveredCapability].title
                      : 'Pre-Production & Adobe Suite Mastery'
                  }
                  subtitle={
                    hoveredCapability !== null && filteredCapabilities[hoveredCapability]
                      ? filteredCapabilities[hoveredCapability].tools
                      : 'Hands-on creative tools and editorial production'
                  }
                  aspect="4/3"
                  theme="dark"
                  imageSrc={
                    hoveredCapability !== null && filteredCapabilities[hoveredCapability]
                      ? filteredCapabilities[hoveredCapability].imageSrc
                      : '/assets/prog-editing.jpg'
                  }
                  className="rounded-2xl transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: THE JOURNEY · THREE YEARS. ONE VISION.
          ========================================================================= */}
      <section className="py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto border-t border-[#e2e1d3]/15">
        <div className="text-center space-y-4 mb-12 max-w-3xl mx-auto">
          <span className="text-xs font-mono font-bold text-[#E32726] uppercase tracking-widest block">
            THE JOURNEY
          </span>
          <h2 className="font-['Anton',sans-serif] text-[clamp(2.25rem,5vw,4.5rem)] text-[#e2e1d3] uppercase tracking-tight leading-none">
            THREE YEARS. ONE VISION.
          </h2>
          <p className="text-xs sm:text-sm text-[#e2e1d3]/70 font-sans">
            Every idea starts somewhere. Ours started in a classroom.
          </p>
          {/* Milestone Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {Object.keys(journeyStories).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveJourneyFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeJourneyFilter === tab
                    ? 'bg-[#E32726] text-white shadow-md shadow-[#E32726]/30'
                    : 'bg-white/5 border border-[#e2e1d3]/15 text-[#e2e1d3]/70 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Journey Story Editorial Card */}
        <div className="bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-12 max-w-5xl mx-auto shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <ImagePlaceholder
                title={activeJourneyFilter}
                subtitle="Milestone snapshot & workshop session"
                aspect="4/3"
                theme="dark"
                imageSrc={journeyStories[activeJourneyFilter].imageSrc}
                className="rounded-2xl"
              />
            </div>
            <div className="md:col-span-7 space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726]">
                {activeJourneyFilter}
              </span>
              <h3 className="font-['Anton',sans-serif] text-2xl sm:text-3xl text-[#e2e1d3] uppercase tracking-tight">
                {journeyStories[activeJourneyFilter].title}
              </h3>
              <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed font-sans">
                {journeyStories[activeJourneyFilter].story}
              </p>
              <div className="p-4 rounded-xl bg-[#121212] border-l-4 border-[#E32726]">
                <p className="text-xs font-sans italic text-[#e2e1d3]/90">
                  "{journeyStories[activeJourneyFilter].quote}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: STUDIO INTAKE / CALL FOR CREATORS (Editorial Spread)
          ========================================================================= */}
      <section className="py-24 px-6 sm:px-12 lg:px-16 border-t border-[#e2e1d3]/15 bg-[#141414]">
        <div className="max-w-6xl mx-auto bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-14 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
                STUDIO INTAKE // 2026
              </span>
              <h2 className="font-['Anton',sans-serif] text-[clamp(2.25rem,4.5vw,3.8rem)] text-[#e2e1d3] uppercase tracking-tight leading-tight">
                Build Your Creative Career with Visual X
              </h2>
              <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed font-sans">
                Whether you're a student looking to learn practical skills, a creator looking to showcase projects, or a brand looking for fresh creative talent.
              </p>
              <div className="pt-2">
                <Link
                  to="/student?tab=register"
                  className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#E32726]/30 hover:scale-105"
                >
                  <span>Step Into The Frame</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div>
              <ImagePlaceholder
                title="Visual X Studio & Auditorium"
                subtitle="Hands-on workshop crowd & student team session"
                aspect="16/9"
                theme="dark"
                imageSrc="/assets/callout-workshop.jpg"
                className="rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
