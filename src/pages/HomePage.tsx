import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

// Animated Counter Component with smooth cubic easing on viewport entry
interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  prefix = '',
  duration = 1800,
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          let startTime: number | null = null;
          const step = (now: number) => {
            if (!startTime) startTime = now;
            const progress = Math.min((now - startTime) / duration, 1);
            // Cubic ease out
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * target));
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted, target, duration]);

  const formatted = target < 10 && prefix === '' ? `0${count}` : count;

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export const HomePage: React.FC = () => {
  // Carousel index for What We Do
  const [whatWeDoIndex, setWhatWeDoIndex] = useState(0);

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
      bio: 'Jacob oversees the operational side of Visual X, making sure projects, people, and processes work together smoothly. He stays involved from the very start of a project, understanding every requirement before the work begins, and continues to oversee it through to completion. From coordinating teams to managing workflows and keeping projects organized, he helps turn creative plans into consistent execution.',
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
      description:
        'Learn skills, build real projects, and showcase your talent with hands-on studio mentorship.',
      link: '/student',
      aspect: '16/9' as const,
      placeholder: 'Student Workspace & Editing Session',
      imageSrc: '/assets/what-students.jpg',
    },
    {
      index: '02',
      category: 'FOR BRANDS',
      title: 'Creative Collaboration',
      description:
        'Collaborate with the next generation of creative talent for high-impact commercial campaigns.',
      link: '/brands',
      aspect: '16/9' as const,
      placeholder: 'Brand Campaign Shoot & Production',
      imageSrc: '/assets/what-brands.jpg',
    },
    {
      index: '03',
      category: 'FOR CREATORS',
      title: 'Tools & Masterclasses',
      description:
        'Explore structured courses and master Adobe Premiere Pro, color grading, lighting, and AI tools.',
      link: '/courses',
      aspect: '16/9' as const,
      placeholder: 'Masterclass Suite & Studio Lighting',
      imageSrc: '/assets/what-creators.jpg',
    },
  ];

  // Studio Capabilities from tumhid.html
  const tumhidCapabilities = [
    {
      title: 'PRE-PRODUCTION',
      image:
        'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/30104e3c-5eea-4b93-93e9-5313698a7156_1600w.webp',
      fallback: '/assets/editorial-artdirection.webp',
      alt: 'Pre-Production',
    },
    {
      title: 'VIDEO EDITING',
      image:
        'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg',
      fallback: '/assets/editorial-matera.jpg',
      alt: 'Video Editing',
    },
    {
      title: 'AFTER EFFECTS',
      image:
        'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg',
      fallback: '/assets/editorial-chance.jpg',
      alt: 'After Effects',
    },
    {
      title: 'PHOTOSHOP',
      image:
        'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg',
      fallback: '/assets/editorial-silvr.jpg',
      alt: 'Photoshop',
    },
    {
      title: 'SOUND DESIGN',
      image:
        'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
      fallback: '/assets/editorial-retrogrid.jpg',
      alt: 'Sound Design',
    },
    {
      title: 'COLOR GRADING',
      image:
        'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5bab247f-35d9-400d-a82b-fd87cfe913d2_1600w.webp',
      fallback: '/assets/editorial-intramuros.webp',
      alt: 'Color Grading',
    },
    {
      title: 'AI WORKFLOWS',
      image:
        'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/30104e3c-5eea-4b93-93e9-5313698a7156_1600w.webp',
      fallback: '/assets/editorial-artdirection.webp',
      alt: 'AI Workflows',
    },
  ];

  // Collaborator brand names (only brand names, no side tags)
  const brandList1 = [
    'STUDIO X',
    'MONOLITH',
    'NEO MEDIA',
    'PULSE FILMS',
    'APEX VISION',
    'CINE CRAFT',
    'HYPERFRAME',
    'HORIZON MEDIA',
  ];

  const brandList2 = [
    'HYPERFRAME',
    'HORIZON MEDIA',
    'APEX VISION',
    'STUDIO X',
    'CINE CRAFT',
    'MONOLITH',
    'PULSE FILMS',
    'NEO MEDIA',
  ];

  const brandList3 = [
    'PULSE FILMS',
    'APEX VISION',
    'STUDIO X',
    'NEO MEDIA',
    'MONOLITH',
    'HORIZON MEDIA',
    'HYPERFRAME',
    'CINE CRAFT',
  ];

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
          {/* Huge Anton Headline matching 412.digital */}
          <div className="overflow-hidden pt-4">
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
          SECTION 2: THE NETWORK (Continuous Counting Animation Metrics Strip)
          ========================================================================= */}
      <section className="border-y border-[#e2e1d3]/15 bg-[#141414] py-8 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#e2e1d3]/10">
          {[
            { target: 500, suffix: '+', label: 'Students Trained' },
            { target: 80, suffix: '+', label: 'Creative Workshops' },
            { target: 50, suffix: '+', label: 'Brand Campaigns' },
            { target: 12, suffix: '+', label: 'Creative Disciplines' },
            { target: 5, suffix: '', label: 'Core Studio Leads' },
          ].map((item, idx) => (
            <div key={idx} className="p-6 text-center group">
              <span className="block font-['Anton',sans-serif] text-4xl sm:text-5xl text-[#e2e1d3] group-hover:text-[#E32726] transition-colors tracking-tight">
                <AnimatedCounter target={item.target} suffix={item.suffix} />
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
          SECTION 4: THE FIVE MINDS (Alternating Editorial Director Spread)
          ========================================================================= */}
      <section className="py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto border-t border-[#e2e1d3]/15">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
            ABOUT US
          </span>
          <h2 className="font-['Anton',sans-serif] text-[clamp(2.25rem,5vw,4.5rem)] text-[#e2e1d3] uppercase tracking-tight leading-none">
            MEET VISUAL X.
          </h2>
          <p className="text-sm sm:text-base text-[#e2e1d3]/80 leading-relaxed font-sans">
            Visual X isn't built by one person. It is built by five individuals with different strengths, different perspectives, and one shared ambition —{' '}
            <strong className="text-white">to create work that stands out.</strong>
          </p>
          <div className="pt-2">
            <span className="font-['Anton',sans-serif] text-sm tracking-widest text-[#E32726] uppercase">
              FIVE MINDS. ONE VISION.
            </span>
          </div>
        </div>

        {/* Alternating Zig-Zag Founder Cards: First Photo Left, Second Photo Right, Third Left, etc. */}
        <div className="space-y-12">
          {founders.map((f, idx) => {
            const isPhotoLeft = idx % 2 === 0;

            return (
              <div
                key={f.id}
                className="bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-12 shadow-2xl transition-all duration-300 hover:border-[#E32726]/40"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
                  {/* Portrait Frame */}
                  <div
                    className={`lg:col-span-5 ${
                      isPhotoLeft ? 'order-1' : 'order-1 lg:order-2'
                    }`}
                  >
                    <div className="relative border border-[#e2e1d3]/20 rounded-2xl overflow-hidden p-2 bg-[#121212] group">
                      <img
                        src={f.imageSrc}
                        alt={f.name}
                        className="w-full aspect-[4/5] object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 bg-black/85 backdrop-blur-md px-3 py-1 rounded border border-[#e2e1d3]/20">
                        <span className="font-mono text-xs text-[#E32726] font-bold">
                          DIR // {f.number}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Director Bio & Editorial Details */}
                  <div
                    className={`lg:col-span-7 space-y-6 ${
                      isPhotoLeft ? 'order-2' : 'order-2 lg:order-1'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">
                        {f.number} — {f.role}
                      </span>
                      <h3 className="font-['Anton',sans-serif] text-4xl sm:text-6xl text-[#e2e1d3] tracking-tight uppercase mt-1">
                        {f.name}
                      </h3>
                    </div>

                    <blockquote className="text-lg sm:text-xl font-['Caveat',cursive] text-[#e2e1d3] border-l-2 border-[#E32726] pl-4">
                      "{f.headline}"
                    </blockquote>

                    <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed font-sans">
                      {f.bio}
                    </p>

                    <div className="pt-4 border-t border-[#e2e1d3]/10 space-y-1">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E32726] block">
                        Key Focus Disciplines:
                      </span>
                      <p className="text-xs font-mono text-[#e2e1d3]/70">
                        {f.focus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: CREATIVE COLLABORATORS (Heading on Top + Vertical Scrolling Brands)
          ========================================================================= */}
      <section className="py-20 border-y border-[#e2e1d3]/15 bg-[#141414] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          {/* Heading on Top */}
          <div className="text-center mb-12 space-y-2">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#E32726] block">
              STUDIO NETWORK
            </span>
            <h2 className="font-['Anton',sans-serif] text-3xl sm:text-5xl uppercase tracking-tight text-[#e2e1d3]">
              Creative Collaborators
            </h2>
          </div>

          {/* Vertical Scrolling Marquee (3 Columns with Top/Bottom Gradient Mask) */}
          <div
            className="relative h-60 sm:h-72 overflow-hidden"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 h-full">
              {/* Column 1: Scrolling Up */}
              <div className="flex flex-col animate-scroll-vertical">
                {[...brandList1, ...brandList1].map((brand, idx) => (
                  <div
                    key={idx}
                    className="py-4 text-center cursor-pointer group"
                  >
                    <span className="font-['Anton',sans-serif] text-2xl sm:text-3xl text-[#e2e1d3]/70 group-hover:text-[#E32726] transition-colors uppercase tracking-wider block">
                      {brand}
                    </span>
                  </div>
                ))}
              </div>

              {/* Column 2: Scrolling Reverse (Down) */}
              <div className="hidden sm:flex flex-col animate-scroll-vertical-reverse">
                {[...brandList2, ...brandList2].map((brand, idx) => (
                  <div
                    key={idx}
                    className="py-4 text-center cursor-pointer group"
                  >
                    <span className="font-['Anton',sans-serif] text-2xl sm:text-3xl text-[#e2e1d3]/70 group-hover:text-[#E32726] transition-colors uppercase tracking-wider block">
                      {brand}
                    </span>
                  </div>
                ))}
              </div>

              {/* Column 3: Scrolling Up */}
              <div className="hidden sm:flex flex-col animate-scroll-vertical">
                {[...brandList3, ...brandList3].map((brand, idx) => (
                  <div
                    key={idx}
                    className="py-4 text-center cursor-pointer group"
                  >
                    <span className="font-['Anton',sans-serif] text-2xl sm:text-3xl text-[#e2e1d3]/70 group-hover:text-[#E32726] transition-colors uppercase tracking-wider block">
                      {brand}
                    </span>
                  </div>
                ))}
              </div>
            </div>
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
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                setWhatWeDoIndex(Math.min(whatWeDoCards.length - 1, whatWeDoIndex + 1))
              }
              className="w-10 h-10 rounded-full border border-[#e2e1d3]/20 flex items-center justify-center hover:border-[#E32726] hover:text-[#E32726] text-[#e2e1d3] transition-colors cursor-pointer"
              aria-label="Next"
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
          SECTION 7: CURRICULUM & PRODUCTION STACK (Studio Capabilities from tumhid.html)
          ========================================================================= */}
      <section
        className="flex flex-col z-20 py-24 md:py-32 relative items-center bg-[#ebebeb] justify-center w-full overflow-hidden"
        id="capabilities"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className="text-center mb-10">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#E32726] block mb-2">
            CURRICULUM &amp; PRODUCTION STACK
          </span>
          <h3 className="font-['Anton',sans-serif] text-3xl md:text-5xl uppercase tracking-tight text-[#111111]">
            Studio Capabilities
          </h3>
        </div>

        <ul className="w-full flex flex-col items-center justify-center group/list">
          {tumhidCapabilities.map((item, idx) => (
            <li
              key={idx}
              className="group/item relative w-full text-center flex items-center justify-center py-2 md:py-1"
            >
              <span className="font-['Anton',sans-serif] text-[clamp(2.5rem,8vw,8rem)] leading-[0.85] uppercase tracking-tighter text-[#111111] md:text-[#c4c4c4] transition-all duration-500 ease-out md:group-hover/list:opacity-20 md:group-hover/item:!opacity-100 md:group-hover/item:!text-[#111111] cursor-pointer inline-block z-20 relative">
                {item.title}
              </span>
              <img
                src={item.image}
                onError={(e) => {
                  const target = e.currentTarget;
                  target.onerror = null;
                  target.src = item.fallback;
                }}
                alt={item.alt}
                className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 w-[22vw] max-w-[380px] aspect-[16/10] object-cover rounded-2xl opacity-0 md:group-hover/item:opacity-100 transition-all duration-500 ease-out pointer-events-none z-10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] scale-95 md:group-hover/item:scale-100 will-change-transform"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* =========================================================================
          SECTION 8: STUDIO INTAKE / CALL FOR CREATORS (Editorial Spread)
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
