import React, { useState } from 'react';
import { Users, Send, Check, ArrowRight, Mail } from 'lucide-react';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

export const ConnectPage: React.FC = () => {
  const [contactSent, setContactSent] = useState(false);

  const updatesList = [
    'New masterclasses',
    'Student productions & films',
    'Pre-production blueprints',
    'Hands-on workshops',
    'Studio events & live shoots',
    'Creative challenges',
    'Visual X announcements',
  ];

  const upcomingEvents = [
    {
      date: 'OCT 12, 2026',
      time: '04:00 PM IST',
      title: 'Cinematic Color Grading in DaVinci & Premiere',
      type: 'Live Practical Workshop',
      location: 'Visual X Studio & Online Stream',
    },
    {
      date: 'OCT 26, 2026',
      time: '05:30 PM IST',
      title: 'Typography & Motion Poster Masterclass',
      type: 'Interactive Session',
      location: 'Visual X Community Discord / Zoom',
    },
    {
      date: 'NOV 08, 2026',
      time: '03:00 PM IST',
      title: 'Student Portfolio Review & Brand Collab Pitch',
      type: 'Industry Showcase',
      location: 'Visual X Creative Hub',
    },
  ];

  return (
    <div className="bg-[#FBFCF8] text-[#121212] min-h-screen py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto space-y-24">
      {/* Hero */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-10">
        <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
          CONNECT WITH VX
        </span>
        <h1 className="font-['Limelight',cursive] text-[clamp(2.5rem,6vw,5.5rem)] text-[#121212] uppercase tracking-tight leading-none">
          Stay Connected With Visual X.
        </h1>
        <p className="text-[#121212]/80 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
          Creativity doesn't stop when the course ends. Follow Visual X, join our community, participate in events, and stay updated with everything happening inside the VX world.
        </p>
        <div className="pt-2">
          <span className="font-['Limelight',cursive] text-sm tracking-widest text-[#E32726] uppercase">
            Connect. Share. Collaborate. Grow.
          </span>
        </div>
      </section>

      {/* 1. SOCIAL MEDIA HUB */}
      <section className="bg-white border border-black/10 rounded-3xl p-8 sm:p-14 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">
              Social Media & Contacts
            </span>
            <h2 className="font-['Limelight',cursive] text-3xl sm:text-4xl text-[#121212] uppercase tracking-tight">
              Follow the Journey.
            </h2>
            <p className="text-xs sm:text-sm text-[#121212]/80 leading-relaxed font-sans">
              Stay plugged into daily creative experiments, breakdown tutorials, student wins, and announcement drops.
            </p>

            <div className="space-y-2 pt-1">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#121212]">
                Stay Updated With:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {updatesList.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-[#121212]/80 font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E32726]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://www.instagram.com/visualxofficial?obrf=MW1wOXliMWJzY3FxMw=="
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-black/5 hover:bg-[#E32726] hover:text-white border border-black/10 text-[#121212] text-xs font-mono font-bold tracking-wider uppercase transition-all inline-flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Instagram</span>
              </a>

              <a
                href="https://chat.whatsapp.com/FxhHAuiMomv7pZkeqlGOgK?s=cl&p=a&mlu=4&ilr=4"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-mono font-bold tracking-wider uppercase transition-all shadow-md inline-flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8.01 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 13.99C16.32 13.86 15.12 13.27 14.9 13.19C14.68 13.1 14.52 13.06 14.36 13.3C14.19 13.55 13.73 14.11 13.59 14.27C13.44 14.44 13.3 14.46 13.06 14.34C12.81 14.21 11.77 13.86 10.54 12.78C9.58 11.92 8.93 10.87 8.81 10.66C8.68 10.45 8.79 10.33 8.92 10.21C9.03 10.1 9.17 9.93 9.29 9.79C9.41 9.65 9.45 9.55 9.53 9.38C9.62 9.22 9.57 9.07 9.51 8.95C9.45 8.83 8.99 7.7 8.8 7.24C8.62 6.79 8.44 6.85 8.3 6.84L7.87 6.84C7.72 6.84 8.53 7.33 8.53 7.33Z"/>
                </svg>
                <span>WhatsApp Community</span>
              </a>

              <a
                href="mailto:visualxofficial.in@gmail.com"
                className="px-6 py-3 rounded-full bg-black/5 hover:bg-black/10 border border-black/10 text-[#121212] text-xs font-mono font-bold tracking-wider uppercase transition-all inline-flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5 text-[#E32726]" />
                <span>Email Us</span>
              </a>
            </div>
          </div>

          <div>
            <ImagePlaceholder
              title="Social Media & Community Broadcast"
              subtitle="Instagram reels production, YouTube studio desk & updates"
              aspect="16/9"
              theme="light"
              imageSrc="/assets/connect-social.jpg"
              className="rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* 2. COMMUNITY (WELCOME TO THE VISUAL X COMMUNITY +) */}
      <section id="community" className="scroll-mt-28 bg-[#F4F5F0] border border-black/10 rounded-3xl p-8 sm:p-12 shadow-md space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-2 text-[#E32726]">
              <Users className="w-4 h-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest">WELCOME</span>
            </div>
            <h3 className="font-['Limelight',cursive] text-2xl sm:text-4xl text-[#121212] uppercase tracking-tight">
              Welcome to the Visual X Community +
            </h3>
            <p className="text-sm text-[#121212]/90 leading-relaxed font-sans font-medium">
              A creative space for students and creators to learn, discuss, and grow in Editing, Photography, Graphic Design, Motion Graphics, Animation, VFX, Color Grading, Camera Handling, Lighting, Typography, Effects, and Transitions.
            </p>
            <p className="text-xs sm:text-sm text-[#121212]/70 leading-relaxed font-sans">
              Stay connected for workshop updates, announcements, resources, and topic-based group discussions.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                'Editing',
                'Photography',
                'Graphic Design',
                'Motion Graphics',
                'Animation',
                'VFX',
                'Color Grading',
                'Camera Handling',
                'Lighting',
                'Typography',
                'Effects',
                'Transitions',
              ].map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-white border border-black/10 text-[11px] font-mono text-[#121212]/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end pt-2 lg:pt-0">
            <a
              href="https://chat.whatsapp.com/FxhHAuiMomv7pZkeqlGOgK?s=cl&p=a&mlu=4&ilr=4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#25D366]/25 hover:scale-105"
            >
              <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8.01 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 13.99C16.32 13.86 15.12 13.27 14.9 13.19C14.68 13.1 14.52 13.06 14.36 13.3C14.19 13.55 13.73 14.11 13.59 14.27C13.44 14.44 13.3 14.46 13.06 14.34C12.81 14.21 11.77 13.86 10.54 12.78C9.58 11.92 8.93 10.87 8.81 10.66C8.68 10.45 8.79 10.33 8.92 10.21C9.03 10.1 9.17 9.93 9.29 9.79C9.41 9.65 9.45 9.55 9.53 9.38C9.62 9.22 9.57 9.07 9.51 8.95C9.45 8.83 8.99 7.7 8.8 7.24C8.62 6.79 8.44 6.85 8.3 6.84L7.87 6.84C7.72 6.84 8.53 7.33 8.53 7.33Z"/>
              </svg>
              <span>Join WhatsApp Group</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. EVENTS & WORKSHOPS SCHEDULE */}
      <section id="events" className="scroll-mt-28 space-y-6">
        <div>
          <span className="text-[#E32726] font-mono font-bold text-xs uppercase tracking-widest block mb-1">
            Live Sessions & Labs
          </span>
          <h2 className="font-['Limelight',cursive] text-3xl sm:text-4xl uppercase tracking-tight text-[#121212]">
            Events & Workshops
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((evt, idx) => (
            <div
              key={idx}
              className="bg-white border border-black/10 hover:border-[#E32726] rounded-2xl p-6 flex flex-col justify-between space-y-4 transition-all shadow-md"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#E32726]">{evt.date}</span>
                  <span className="text-[10px] font-mono uppercase text-[#121212]/70 bg-black/5 px-2 py-0.5 rounded border border-black/10">
                    {evt.time}
                  </span>
                </div>
                <h4 className="font-['Limelight',cursive] text-lg text-[#121212] leading-snug uppercase">
                  {evt.title}
                </h4>
                <p className="text-xs font-sans text-[#121212]/60">{evt.location}</p>
              </div>

              <div className="pt-3 border-t border-black/10 flex items-center justify-between">
                <span className="text-xs font-sans text-[#121212]/70">{evt.type}</span>
                <button className="text-xs font-mono font-bold text-[#E32726] hover:underline uppercase tracking-wider cursor-pointer">
                  RSVP Spot →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CONTACT US */}
      <section id="contact" className="scroll-mt-28 max-w-3xl mx-auto bg-white border border-black/10 rounded-3xl p-8 sm:p-12 shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726] block">Direct Line</span>
          <h2 className="font-['Limelight',cursive] text-3xl sm:text-4xl uppercase tracking-tight text-[#121212]">Contact Us</h2>
          <p className="text-xs text-[#121212]/70 font-sans">
            Have a question about courses, workshops, or partnership ideas? Send us a message or reach out directly at{' '}
            <a href="mailto:visualxofficial.in@gmail.com" className="text-[#E32726] underline font-bold">
              visualxofficial.in@gmail.com
            </a>
          </p>
        </div>

        {contactSent ? (
          <div className="p-8 rounded-2xl bg-[#F4F5F0] border border-black/10 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#E32726] text-white mx-auto flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-['Limelight',cursive] text-xl text-[#121212] uppercase tracking-wide">Message Dispatched</h4>
            <p className="text-xs text-[#121212]/70 font-sans">We'll get back to you directly via email at visualxofficial.in@gmail.com or WhatsApp.</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setContactSent(true); }} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">Your Name</label>
                <input required type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40" />
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">Email Address</label>
                <input required type="email" placeholder="name@domain.com" className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">Subject</label>
              <input required type="text" placeholder="e.g. Course details / Workshop registration" className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40" />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">Message</label>
              <textarea required rows={4} placeholder="Type your message here..." className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40" />
            </div>

            <button type="submit" className="w-full py-4 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-[#E32726]/25 inline-flex items-center justify-center gap-2 hover:scale-[1.01] cursor-pointer">
              <span>Send Message</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
