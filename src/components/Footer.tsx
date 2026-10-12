import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="pt-24 pb-8 px-6 sm:px-12 lg:px-16 border-t border-[#e2e1d3]/15 flex flex-col justify-between relative bg-[#121212] text-[#e2e1d3] overflow-hidden">
      {/* 4 Editorial Columns */}
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 z-10">
        {/* Column 1: New Business & Direct Connect */}
        <div className="flex flex-col gap-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#E32726]">
            New Business & Studio
          </span>
          <a
            href="mailto:contact@visualx.studio"
            className="text-2xl font-['Black_Ops_One',cursive] tracking-tight text-[#e2e1d3] hover:text-[#E32726] transition-colors"
          >
            contact@visualx.studio
          </a>
          <p className="text-xs text-[#e2e1d3]/60 leading-relaxed font-sans mt-2">
            Visual X is a pre-production studio & creative community turning ideas into visual experiences.
          </p>
          <div className="pt-2">
            <span className="font-['Black_Ops_One',cursive] text-sm tracking-widest text-[#E32726] uppercase">
              LEARN. CREATE. GROW.
            </span>
          </div>
        </div>

        {/* Column 2: Studio & Academy Navigation */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#E32726]">
            Studio & Academy
          </span>
          <ul className="space-y-2 text-xs font-sans">
            <li>
              <Link to="/student?tab=register" className="text-[#e2e1d3]/80 hover:text-white transition-colors">
                Student Community & Register
              </Link>
            </li>
            <li>
              <Link to="/brands" className="text-[#e2e1d3]/80 hover:text-white transition-colors">
                Brand Collaborations & Production
              </Link>
            </li>
            <li>
              <Link to="/courses#video-editing" className="text-[#e2e1d3]/80 hover:text-white transition-colors">
                Video Editing & Premiere Pro
              </Link>
            </li>
            <li>
              <Link to="/courses#graphic-design" className="text-[#e2e1d3]/80 hover:text-white transition-colors">
                Visual Identity & Photoshop
              </Link>
            </li>
            <li>
              <Link to="/courses#ai-tools" className="text-[#e2e1d3]/80 hover:text-white transition-colors">
                AI Tools & Creative Workflows
              </Link>
            </li>
            <li>
              <Link to="/plans" className="text-[#E32726] hover:underline font-semibold">
                Membership Plans
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: The Collective & Vision */}
        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#E32726]">
            Studio Directors
          </span>
          <ul className="space-y-2 text-xs font-sans text-[#e2e1d3]/80">
            <li>
              <Link to="/about#team" className="hover:text-white transition-colors">
                01 — Vijay <span className="text-[#e2e1d3]/50">/ Creative Director</span>
              </Link>
            </li>
            <li>
              <Link to="/about#team" className="hover:text-white transition-colors">
                02 — Jacob <span className="text-[#e2e1d3]/50">/ Operations Director</span>
              </Link>
            </li>
            <li>
              <Link to="/about#team" className="hover:text-white transition-colors">
                03 — Nithish <span className="text-[#e2e1d3]/50">/ Production Director</span>
              </Link>
            </li>
            <li>
              <Link to="/about#team" className="hover:text-white transition-colors">
                04 — Abhiraj <span className="text-[#e2e1d3]/50">/ Business Development</span>
              </Link>
            </li>
            <li>
              <Link to="/about#team" className="hover:text-white transition-colors">
                05 — Azhar <span className="text-[#e2e1d3]/50">/ Media & Content Head</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Socials & Back to Top */}
        <div className="flex flex-col gap-4 justify-between">
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#E32726] block">
              Connect
            </span>
            <div className="flex items-center gap-2.5">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#e2e1d3]/70 hover:text-white hover:bg-[#E32726] hover:border-[#E32726] transition-all"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#e2e1d3]/70 hover:text-white hover:bg-[#E32726] hover:border-[#E32726] transition-all"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8.01 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 13.99C16.32 13.86 15.12 13.27 14.9 13.19C14.68 13.1 14.52 13.06 14.36 13.3C14.19 13.55 13.73 14.11 13.59 14.27C13.44 14.44 13.3 14.46 13.06 14.34C12.81 14.21 11.77 13.86 10.54 12.78C9.58 11.92 8.93 10.87 8.81 10.66C8.68 10.45 8.79 10.33 8.92 10.21C9.03 10.1 9.17 9.93 9.29 9.79C9.41 9.65 9.45 9.55 9.53 9.38C9.62 9.22 9.57 9.07 9.51 8.95C9.45 8.83 8.99 7.7 8.8 7.24C8.62 6.79 8.44 6.85 8.3 6.84L7.87 6.84C7.72 6.84 8.53 7.33 8.53 7.33Z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#e2e1d3]/70 hover:text-white hover:bg-[#E32726] hover:border-[#E32726] transition-all"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#e2e1d3]/70 hover:text-white hover:bg-[#E32726] hover:border-[#E32726] transition-all"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              {/* X */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#e2e1d3]/70 hover:text-white hover:bg-[#E32726] hover:border-[#E32726] transition-all"
                aria-label="X"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#e2e1d3]/20 hover:border-[#E32726] hover:text-[#E32726] text-xs font-mono uppercase tracking-wider transition-all duration-300 group cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Massive Oversized Running Typography (412.digital signature) */}
      <div className="w-full overflow-hidden mt-16 select-none pointer-events-none">
        <h1 className="font-['Black_Ops_One',cursive] text-[18vw] leading-[0.72] tracking-tight uppercase text-center text-[#e2e1d3]/10 translate-y-[12%]">
          VISUAL X
        </h1>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl w-full mx-auto pt-6 border-t border-[#e2e1d3]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#e2e1d3]/50 z-10">
        <p>© 2026 Visual X Studio. All rights reserved.</p>
        <p className="font-mono text-[11px] tracking-widest text-[#E32726]">
          PRE-PRODUCTION // STORYTELLING // COMMUNITY
        </p>
      </div>
    </footer>
  );
};
