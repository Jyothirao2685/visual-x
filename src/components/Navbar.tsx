import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface NavItem {
  label: string;
  href?: string;
  dropdown?: { label: string; href: string; external?: boolean }[];
}

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname, location.search]);

  // Lock body scroll when overlay menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems: NavItem[] = [
    { label: 'HOME', href: '/' },
    {
      label: 'STUDENT',
      dropdown: [
        { label: 'Login', href: '/student?tab=login' },
        { label: 'Register', href: '/student?tab=register' },
        { label: 'Student Projects', href: '/student?tab=projects' },
        { label: 'Share Your Project', href: '/student?tab=share' },
      ],
    },
    {
      label: 'BRANDS',
      dropdown: [
        { label: 'Creative Collaboration', href: '/brands#collaboration' },
        { label: 'Content Creation', href: '/brands#content' },
        { label: 'Brand Campaigning', href: '/brands#campaigning' },
        { label: 'Student Talent', href: '/brands#talent' },
      ],
    },
    {
      label: 'COURSES',
      dropdown: [
        { label: 'Video Editing', href: '/courses#video-editing' },
        { label: 'Graphic Designing', href: '/courses#graphic-design' },
        { label: 'Audio', href: '/courses#audio' },
        { label: 'Adobe Premiere Pro', href: '/courses#premiere-pro' },
        { label: 'Creative Courses', href: '/courses#creative-courses' },
        { label: 'AI Tools', href: '/courses#ai-tools' },
      ],
    },
    {
      label: 'PLANS',
      dropdown: [
        { label: '1-Month Single Plan', href: '/plans#single-plan' },
        { label: '2-Month Bundle Plan', href: '/plans#bundle-plan' },
      ],
    },
    {
      label: 'CONNECT WITH VX',
      dropdown: [
        { label: 'Instagram', href: 'https://www.instagram.com/visualxofficial?obrf=MW1wOXliMWJzY3FxMw==', external: true },
        { label: 'WhatsApp Community', href: 'https://chat.whatsapp.com/FxhHAuiMomv7pZkeqlGOgK?s=cl&p=a&mlu=4&ilr=4', external: true },
        { label: 'YouTube', href: 'https://youtube.com', external: true },
        { label: 'Community', href: '/connect#community' },
        { label: 'Events & Workshops', href: '/connect#events' },
        { label: 'Contact Us', href: '/connect#contact' },
      ],
    },
    {
      label: 'ABOUT US',
      dropdown: [
        { label: 'What is Visual X?', href: '/about#what-is-vx' },
        { label: 'Why Visual X?', href: '/about#why-vx' },
        { label: 'Our Vision', href: '/about#vision' },
        { label: 'Our Mission', href: '/about#mission' },
        { label: 'Meet the Team', href: '/about#team' },
      ],
    },
  ];

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[94%] max-w-7xl z-50 transition-all duration-300 px-6 sm:px-8 py-3.5 flex items-center justify-between rounded-full shadow-lg ${
          scrolled || mobileMenuOpen
            ? 'bg-[#FBFCF8]/95 backdrop-blur-md border border-black/10 shadow-black/5 text-[#121212]'
            : 'bg-[#FBFCF8]/85 backdrop-blur-md border border-black/10 shadow-black/5 text-[#121212]'
        }`}
      >
        {/* Brand Lockup */}
        <Link to="/" className="flex items-center z-50 group py-0.5" aria-label="Visual X Home">
          <img
            src="/assets/visual-x-logo.png"
            alt="Visual X"
            className="h-7 sm:h-8 md:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Editorial Navigation Links */}
        <nav className="hidden xl:flex items-center gap-7">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {item.href ? (
                <Link
                  to={item.href}
                  className="relative text-xs uppercase tracking-widest text-[#121212]/80 hover:text-[#121212] font-medium py-1 transition-colors after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-[#E32726] after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  className={`relative text-xs uppercase tracking-widest flex items-center gap-1 font-medium py-1 transition-colors ${
                    activeDropdown === item.label
                      ? 'text-[#E32726]'
                      : 'text-[#121212]/80 hover:text-[#121212]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      activeDropdown === item.label ? 'rotate-180 text-[#E32726]' : 'text-[#121212]/40'
                    }`}
                  />
                </button>
              )}

              {/* Dropdown Menu */}
              {item.dropdown && activeDropdown === item.label && (
                <div className="absolute top-full left-0 w-60 pt-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-[#FFFFFF] border border-black/10 rounded-xl p-2 shadow-2xl backdrop-blur-xl">
                    {item.dropdown.map((sub) =>
                      sub.external ? (
                        <a
                          key={sub.label}
                          href={sub.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block px-3 py-2 text-xs text-[#121212]/75 hover:text-[#121212] hover:bg-black/5 rounded-lg transition-colors font-sans"
                        >
                          {sub.label}
                        </a>
                      ) : (
                        <Link
                          key={sub.label}
                          to={sub.href}
                          className="block px-3 py-2 text-xs text-[#121212]/75 hover:text-[#121212] hover:bg-black/5 rounded-lg transition-colors font-sans"
                        >
                          {sub.label}
                        </Link>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right CTA and 3-line Hamburger Button */}
        <div className="flex items-center gap-5 z-50">
          <Link
            to="/student?tab=register"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md shadow-[#E32726]/20 hover:scale-[1.02]"
          >
            <span>JOIN NOW</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {/* 3-line Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="relative w-8 h-4 flex flex-col justify-between items-end group focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            <span
              className={`w-full h-[2px] bg-[#121212] origin-center transition-all duration-300 ease-in-out ${
                mobileMenuOpen ? 'rotate-45 translate-y-[7px] bg-[#E32726]' : ''
              }`}
            />
            <span
              className={`w-3/4 h-[2px] bg-[#121212] origin-center transition-all duration-300 ease-in-out group-hover:w-full ${
                mobileMenuOpen ? 'opacity-0 scale-x-0' : ''
              }`}
            />
            <span
              className={`w-full h-[2px] bg-[#121212] origin-center transition-all duration-300 ease-in-out ${
                mobileMenuOpen ? '-rotate-45 -translate-y-[7px] bg-[#E32726]' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Fullscreen Editorial Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#FBFCF8] flex flex-col justify-center px-8 sm:px-16 lg:px-24 transition-all duration-500 ease-[cubic-bezier(0.86,0,0.07,1)] ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto visible'
            : 'opacity-0 pointer-events-none invisible'
        }`}
      >
        <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Big Menu Items */}
          <nav className="lg:col-span-8 flex flex-col text-[clamp(2rem,5vw,4.5rem)] uppercase leading-none tracking-tight font-['Limelight',cursive] text-left gap-y-4 text-[#121212]">
            {navItems.map((item, idx) => (
              <div key={item.label} className="overflow-hidden">
                <Link
                  to={item.href || (item.dropdown ? item.dropdown[0].href : '/')}
                  onClick={() => setMobileMenuOpen(false)}
                  className="relative inline-block w-fit group text-[#121212] hover:text-[#E32726] transition-colors duration-300 after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[2px] after:bottom-1 after:left-0 after:bg-[#E32726] after:origin-bottom-right after:transition-transform after:duration-400 hover:after:scale-x-100 hover:after:origin-bottom-left"
                >
                  <span className="text-xs font-mono font-normal tracking-widest text-[#E32726] mr-4 align-middle">
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </Link>
              </div>
            ))}
          </nav>

          {/* Right Column: Editorial Contact & Community Info */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-black/10 pt-8 lg:pt-0 lg:pl-10 space-y-8 text-[#121212]/80">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E32726] block mb-2">
                STUDIO & ACADEMY
              </span>
              <p className="text-sm font-sans leading-relaxed text-[#121212]/85">
                Visual X is a pre-production creative studio and creative platform for video editing, cinematography, motion graphics, and visual storytelling.
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E32726] block mb-2">
                DIRECT INQUIRY
              </span>
              <a
                href="mailto:visualxofficial.in@gmail.com"
                className="font-['Limelight',cursive] text-xl text-[#121212] hover:text-[#E32726] transition-colors"
              >
                visualxofficial.in@gmail.com
              </a>
            </div>

            <div className="pt-2">
              <Link
                to="/student?tab=register"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-[#E32726]/25"
              >
                <span>JOIN VISUAL X</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
