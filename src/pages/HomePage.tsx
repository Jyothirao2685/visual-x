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
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const scrollCards = (direction: 'prev' | 'next') => {
    if (cardsContainerRef.current) {
      const cardWidth = cardsContainerRef.current.firstElementChild?.clientWidth || 320;
      cardsContainerRef.current.scrollBy({
        left: direction === 'next' ? cardWidth + 24 : -(cardWidth + 24),
        behavior: 'smooth',
      });
    }
  };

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
      fallbackSrc: '/assets/brand-talent.jpg',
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
      fallbackSrc: '/assets/brand-content.jpg',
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
      fallbackSrc: '/assets/course-premiere.jpg',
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

  // Collaborator brand names for horizontal marquee (only brand names)
  const brandNames = [
    'STUDIO X',
    'MONOLITH',
    'NEO MEDIA',
    'PULSE FILMS',
    'APEX VISION',
    'CINE CRAFT',
    'HYPERFRAME',
    'HORIZON MEDIA',
    'REDLINE',
    'BLACKBOX AUDIO',
  ];

  return (
    <div className="bg-[#FBFCF8] text-[#121212] selection:bg-[#E32726] selection:text-white">
      {/* =========================================================================
          SECTION 1: HERO SECTION (Cinematic Editorial Header)
          ========================================================================= */}
      <section className="relative min-h-[92vh] flex flex-col justify-between pt-36 pb-20 px-6 sm:px-12 lg:px-16 overflow-hidden">
        {/* Ambient Crimson Glow */}
        <div
          id="hero-glow"
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[750px] h-[500px] sm:h-[750px] bg-[#E32726] rounded-full blur-[170px] opacity-15 pointer-events-none -z-10"
        />

        <div className="max-w-6xl mx-auto w-full text-center space-y-8 z-10">
          {/* Main Limelight Headline */}
          <div className="overflow-hidden pt-4">
            <h1 className="font-['Limelight',cursive] text-[clamp(2.75rem,8.5vw,7.8rem)] uppercase leading-[0.92] tracking-tight text-[#121212]">
              WE TURN IDEAS <br />
              <span className="text-[#E32726]">INTO VISUALS.</span>
            </h1>
          </div>

          {/* Lead Copy in Editorial Inter */}
          <div className="space-y-3 max-w-3xl mx-auto text-left sm:text-center">
            <p className="text-base sm:text-lg text-[#121212] font-medium leading-relaxed">
              Visual X is a creative media studio where ideas become powerful visual experiences.
            </p>
            <p className="text-xs sm:text-sm text-[#121212]/75 leading-relaxed font-sans">
              We combine creative direction, visual storytelling, design, photography, videography, and digital content to create work that captures attention and leaves an impression.
            </p>
            <p className="text-xs sm:text-sm text-[#121212]/60 leading-relaxed font-sans">
              From a simple concept to a complete visual identity, we bring ideas to life with creativity, purpose, and attention to detail.
            </p>
          </div>

          {/* Tagline & Architectural Action Buttons */}
          <div className="pt-4 flex flex-col items-center gap-4">
            <span className="font-['Limelight',cursive] text-sm tracking-widest text-[#E32726] uppercase">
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
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-black/5 hover:bg-black/10 text-[#121212] font-bold rounded-full transition-all border border-black/10"
              >
                <span>About Visual X</span>
              </a>
            </div>
          </div>
        </div>

        {/* Hero Media Frame with Film Corner Geometry */}
        <div className="mt-14 max-w-6xl mx-auto w-full relative z-10">
          <div className="border border-black/10 rounded-3xl p-2 sm:p-3 bg-white shadow-xl">
            <ImagePlaceholder
              title="Creators Community & Studio Sessions"
              subtitle="Hero crowd photo frame / hands-on multimedia workshop"
              aspect="21/9"
              theme="light"
              imageSrc="/assets/hero-media.jpg"
              className="rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: THE NETWORK (Continuous Counting Animation Metrics Strip)
          ========================================================================= */}
      <section className="border-y border-black/10 bg-[#F4F5F0] py-8 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
          {[
            { target: 500, suffix: '+', label: 'Students Trained' },
            { target: 80, suffix: '+', label: 'Creative Workshops' },
            { target: 50, suffix: '+', label: 'Brand Campaigns' },
            { target: 12, suffix: '+', label: 'Creative Disciplines' },
            { target: 5, suffix: '', label: 'Core Studio Leads' },
          ].map((item, idx) => (
            <div key={idx} className="p-6 text-center group">
              <span className="block font-['Limelight',cursive] text-4xl sm:text-5xl text-[#121212] group-hover:text-[#E32726] transition-colors tracking-tight">
                <AnimatedCounter target={item.target} suffix={item.suffix} />
              </span>
              <span className="block text-[11px] font-mono uppercase tracking-widest text-[#121212]/60 mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: INTRO (Video Showcase)
          ========================================================================= */}
      <section
        id="intro"
        className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-t border-black/10 bg-[#FBFCF8]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-black/10 bg-black shadow-2xl aspect-video w-full">
            <video
              autoPlay
              loop
              muted
              playsInline
              controls
              poster="/assets/intro-video-poster.jpg"
              className="w-full h-full object-cover"
            >
              <source src="/assets/VID_20261012_112526.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: CREATIVE COLLABORATORS (Compact, Sleek 1-Line Marquee Strip)
          ========================================================================= */}
      <section className="py-10 sm:py-12 border-y border-black/10 bg-[#F4F5F0] overflow-hidden relative z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 mb-5 sm:mb-6">
          {/* Compact Heading on Top */}
          <div className="text-center space-y-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#E32726] block">
              STUDIO NETWORK
            </span>
            <h2 className="font-['Limelight',cursive] text-xl sm:text-2xl md:text-3xl uppercase tracking-tight text-[#121212]">
              Creative Collaborators
            </h2>
          </div>
        </div>

        {/* Continuous Horizontal Scrolling Track with Side Gradient Fades - Sleek 1 Line */}
        <div
          className="relative w-full overflow-hidden py-2"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
          }}
        >
          {/* Single Horizontal Row with refined, proportional typography */}
          <div className="animate-scroll-horizontal flex items-center gap-10 sm:gap-14 whitespace-nowrap">
            {[...brandNames, ...brandNames].map((brand, idx) => (
              <div
                key={idx}
                className="flex items-center gap-10 sm:gap-14 group cursor-pointer"
              >
                <span className="font-['Limelight',cursive] text-xl sm:text-2xl md:text-3xl text-[#121212]/60 group-hover:text-[#E32726] transition-colors tracking-wider uppercase">
                  {brand}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#E32726]/60 group-hover:bg-[#E32726] transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: WHAT WE DO (Brutalist Editorial Pillars with Video Media)
          ========================================================================= */}
      <section className="py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block mb-1">
              PILLARS
            </span>
            <h2 className="font-['Limelight',cursive] text-3xl sm:text-5xl uppercase tracking-tight text-[#121212]">
              What We Do at Visual X
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollCards('prev')}
              className="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center hover:border-[#E32726] hover:text-[#E32726] text-[#121212] transition-colors cursor-pointer"
              aria-label="Previous card"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollCards('next')}
              className="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center hover:border-[#E32726] hover:text-[#E32726] text-[#121212] transition-colors cursor-pointer"
              aria-label="Next card"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div ref={cardsContainerRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {whatWeDoCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white border border-black/10 rounded-3xl overflow-hidden hover:border-[#E32726] transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-xl"
            >
              <div>
                <div className="p-3">
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#F4F5F0] border border-black/10 group-hover:border-[#E32726]/30 transition-colors shadow-inner">
                    <img
                      src={card.imageSrc}
                      alt={card.placeholder || card.title}
                      loading="eager"
                      decoding="async"
                      onError={(e) => {
                        const target = e.currentTarget;
                        target.onerror = null;
                        if (card.fallbackSrc) {
                          target.src = card.fallbackSrc;
                        }
                      }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end p-4">
                      <span className="text-white text-xs font-mono font-medium drop-shadow-md">
                        {card.placeholder}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-2 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest">
                      {card.index} // {card.category}
                    </span>
                  </div>
                  <h3 className="font-['Limelight',cursive] text-2xl text-[#121212] tracking-wide uppercase group-hover:text-[#E32726] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#121212]/70 leading-relaxed font-sans">
                    {card.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to={card.link}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#121212] hover:text-[#E32726] uppercase tracking-wider transition-colors"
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
          SECTION 6: CURRICULUM & PRODUCTION STACK (Studio Capabilities)
          ========================================================================= */}
      <section
        className="flex flex-col z-20 py-24 md:py-32 relative items-center bg-[#F4F5F0] border-y border-black/10 justify-center w-full overflow-hidden"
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
          <h3 className="font-['Limelight',cursive] text-3xl md:text-5xl uppercase tracking-tight text-[#121212]">
            Studio Capabilities
          </h3>
        </div>

        <ul className="w-full flex flex-col items-center justify-center group/list">
          {tumhidCapabilities.map((item, idx) => (
            <li
              key={idx}
              className="group/item relative w-full text-center flex items-center justify-center py-2 md:py-1"
            >
              <span className="font-['Limelight',cursive] text-[clamp(2.5rem,8vw,8rem)] leading-[0.92] uppercase tracking-tighter text-[#121212] md:text-[#a5a5a0] transition-all duration-500 ease-out md:group-hover/list:opacity-20 md:group-hover/item:!opacity-100 md:group-hover/item:!text-[#121212] cursor-pointer inline-block z-20 relative">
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
                className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 w-[22vw] max-w-[380px] aspect-[16/10] object-cover rounded-2xl opacity-0 md:group-hover/item:opacity-100 transition-all duration-500 ease-out pointer-events-none z-10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] scale-95 md:group-hover/item:scale-100 will-change-transform"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* =========================================================================
          SECTION 7: STUDIO INTAKE / CALL FOR CREATORS (Editorial Spread)
          ========================================================================= */}
      <section className="py-24 px-6 sm:px-12 lg:px-16 border-t border-black/10 bg-[#FBFCF8]">
        <div className="max-w-6xl mx-auto bg-white border border-black/10 rounded-3xl p-8 sm:p-14 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
                STUDIO INTAKE // 2026
              </span>
              <h2 className="font-['Limelight',cursive] text-[clamp(2.25rem,4.5vw,3.8rem)] text-[#121212] uppercase tracking-tight leading-tight">
                Build Your Creative Career with Visual X
              </h2>
              <p className="text-xs sm:text-sm text-[#121212]/80 leading-relaxed font-sans">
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
                theme="light"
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
