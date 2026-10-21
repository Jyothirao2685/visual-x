import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Lock, UserPlus, UploadCloud, FolderCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

export const StudentPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTabParam = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState<string>(activeTabParam);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  const projectCategories = [
    'Video edits',
    'Graphic designs',
    'Photography',
    'Creative videos',
    'Posters',
    'Reels',
    'Motion graphics',
  ];

  const studentShowcase = [
    { title: 'Cinematic Travel Reel', author: 'Rahul M.', category: 'Video edits', aspect: '16/9' as const, imageSrc: '/assets/showcase-1.jpg' },
    { title: 'Cyberpunk Poster Design', author: 'Ananya S.', category: 'Graphic designs', aspect: '4/5' as const, imageSrc: '/assets/showcase-2.jpg' },
    { title: 'Automotive Low-Light Shoot', author: 'Dev K.', category: 'Photography', aspect: '16/9' as const, imageSrc: '/assets/showcase-3.jpg' },
    { title: 'Brand Motion Title Sequence', author: 'Sneha P.', category: 'Motion graphics', aspect: '16/9' as const, imageSrc: '/assets/showcase-4.jpg' },
    { title: 'Festival Campaign Teaser', author: 'Arjun T.', category: 'Creative videos', aspect: '4/5' as const, imageSrc: '/assets/showcase-5.jpg' },
    { title: 'Modern Typography Editorial', author: 'Meera V.', category: 'Posters', aspect: '4/5' as const, imageSrc: '/assets/showcase-6.jpg' },
  ];

  return (
    <div className="bg-[#FBFCF8] text-[#121212] min-h-screen py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto space-y-20">
      {/* Hero */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-10">
        <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
          STUDENT PLATFORM
        </span>
        <h1 className="font-['Limelight',cursive] text-[clamp(2.5rem,6vw,5.5rem)] text-[#121212] uppercase tracking-tight leading-none">
          Your Creative Journey Starts Here.
        </h1>
        <p className="text-[#121212]/80 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
          Visual X gives students a platform to learn, create, showcase their work, and connect with a growing creative community. Whether you're starting from zero or already have creative skills, Visual X helps you take the next step.
        </p>

        {/* Tab Navigation Pill Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {[
            { id: 'overview', label: 'Student Hub' },
            { id: 'login', label: 'Login' },
            { id: 'register', label: 'Register' },
            { id: 'share', label: 'Share Your Project' },
            { id: 'projects', label: 'Student Projects' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#E32726] text-white shadow-md shadow-[#E32726]/30'
                  : 'bg-black/5 text-[#121212]/70 hover:text-black border border-black/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* 1. OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-black/10 rounded-3xl p-8 space-y-4 shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-[#F4F5F0] border border-black/10 text-[#E32726] flex items-center justify-center">
                <FolderCheck className="w-5 h-5" />
              </div>
              <h3 className="font-['Limelight',cursive] text-xl text-[#121212] tracking-wide uppercase">Practical Learning</h3>
              <p className="text-xs text-[#121212]/70 leading-relaxed font-sans">
                Step-by-step masterclasses covering pre-production, video editing, motion design, and industry standard Adobe software workflows.
              </p>
            </div>

            <div className="bg-white border border-black/10 rounded-3xl p-8 space-y-4 shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-[#F4F5F0] border border-black/10 text-[#E32726] flex items-center justify-center">
                <UploadCloud className="w-5 h-5" />
              </div>
              <h3 className="font-['Limelight',cursive] text-xl text-[#121212] tracking-wide uppercase">Showcase Your Work</h3>
              <p className="text-xs text-[#121212]/70 leading-relaxed font-sans">
                Publish your films, editorial designs, photography series, and motion projects directly to the Visual X network.
              </p>
            </div>

            <div className="bg-white border border-black/10 rounded-3xl p-8 space-y-4 shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-[#F4F5F0] border border-black/10 text-[#E32726] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-['Limelight',cursive] text-xl text-[#121212] tracking-wide uppercase">Real Client Exposure</h3>
              <p className="text-xs text-[#121212]/70 leading-relaxed font-sans">
                Connect with collaborating brands looking for fresh creative talent, junior editors, and digital creators.
              </p>
            </div>
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => handleTabChange('register')}
              className="px-8 py-3.5 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold tracking-wider uppercase inline-flex items-center gap-2 shadow-lg shadow-[#E32726]/25 transition-all hover:scale-105 cursor-pointer"
            >
              <span>Get Started as a Student</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. LOGIN TAB */}
      {activeTab === 'login' && (
        <div className="max-w-md mx-auto bg-white border border-black/10 rounded-3xl p-8 sm:p-12 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-[#F4F5F0] border border-black/10 mx-auto flex items-center justify-center mb-2">
              <Lock className="w-5 h-5 text-[#E32726]" />
            </div>
            <h2 className="font-['Limelight',cursive] text-3xl text-[#121212] uppercase tracking-tight">Welcome Back.</h2>
            <p className="text-xs text-[#121212]/70 leading-relaxed font-sans">
              Continue your creative journey with Visual X. Access your courses, projects, community, and creative opportunities—all in one place.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4 font-sans">
            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="student@visualx.com"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-[#E32726]/25 mt-2 cursor-pointer"
            >
              Login to Visual X
            </button>
          </form>

          <p className="text-center text-xs text-[#121212]/60 font-sans">
            Don't have an account?{' '}
            <button
              onClick={() => handleTabChange('register')}
              className="text-[#E32726] font-semibold hover:underline cursor-pointer"
            >
              Register here
            </button>
          </p>
        </div>
      )}

      {/* 3. REGISTER TAB */}
      {activeTab === 'register' && (
        <div className="max-w-md mx-auto bg-white border border-black/10 rounded-3xl p-8 sm:p-12 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-[#F4F5F0] border border-black/10 mx-auto flex items-center justify-center mb-2">
              <UserPlus className="w-5 h-5 text-[#E32726]" />
            </div>
            <h2 className="font-['Limelight',cursive] text-3xl text-[#121212] uppercase tracking-tight">Start Your Journey.</h2>
            <p className="text-xs text-[#121212]/70 leading-relaxed font-sans">
              Join a community of students and creators who are learning, creating, and growing together. Create your Visual X profile and unlock your creative journey.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4 font-sans">
            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your Full Name"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="your.email@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">
                Primary Creative Interest
              </label>
              <select className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors">
                <option>Video Editing & Storyboarding (Premiere Pro)</option>
                <option>Motion Graphics & VFX (After Effects)</option>
                <option>Graphic Design & Identity (Photoshop)</option>
                <option>Cinematography & Lighting</option>
                <option>Audio Architecture & Sound Design</option>
                <option>Pre-Production & Creative Direction</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Create a strong password"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-[#E32726]/25 mt-2 cursor-pointer"
            >
              Create Your Account
            </button>
          </form>

          <p className="text-center text-xs text-[#121212]/60 font-sans">
            Already have an account?{' '}
            <button
              onClick={() => handleTabChange('login')}
              className="text-[#E32726] font-semibold hover:underline cursor-pointer"
            >
              Login here
            </button>
          </p>
        </div>
      )}

      {/* 4. SHARE PROJECTS TAB */}
      {activeTab === 'share' && (
        <div className="max-w-3xl mx-auto bg-white border border-black/10 rounded-3xl p-8 sm:p-12 shadow-xl space-y-8">
          <div className="text-center space-y-2">
            <span className="text-[#E32726] font-mono font-bold text-xs uppercase tracking-widest block">
              Upload Studio
            </span>
            <h2 className="font-['Limelight',cursive] text-3xl sm:text-4xl text-[#121212] uppercase tracking-tight">
              Your Work Deserves to Be Seen.
            </h2>
            <p className="text-xs sm:text-sm text-[#121212]/70 leading-relaxed max-w-xl mx-auto font-sans">
              Share your creative work with the Visual X community. Upload your projects, showcase your skills, receive feedback, and let people discover your creativity.
            </p>
          </div>

          <div className="space-y-3 font-sans">
            <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider">
              Select What You Are Sharing:
            </label>
            <div className="flex flex-wrap gap-2">
              {projectCategories.map((cat, i) => (
                <span
                  key={i}
                  className="px-3.5 py-1.5 rounded-full bg-[#F4F5F0] border border-black/10 text-xs font-mono text-[#121212]/80 hover:border-[#E32726] hover:text-[#E32726] cursor-pointer transition-colors"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Drag & Drop Box */}
          <div className="border-2 border-dashed border-black/15 hover:border-[#E32726] rounded-2xl p-10 text-center space-y-3 bg-[#F4F5F0] transition-colors cursor-pointer">
            <div className="w-12 h-12 rounded-full bg-[#E32726]/10 text-[#E32726] mx-auto flex items-center justify-center">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#121212]">Drag and drop your project media files</p>
              <p className="text-xs text-[#121212]/60 mt-0.5 font-sans">Supports MP4, MOV, PNG, JPG, PSD, AI, or project links</p>
            </div>
            <button className="px-5 py-2 rounded-full bg-white border border-black/10 text-[#121212] text-xs font-mono font-bold uppercase tracking-wider hover:border-[#E32726] cursor-pointer">
              Browse Files
            </button>
          </div>

          <div className="space-y-4 font-sans">
            <div>
              <label className="block text-xs font-mono font-bold text-[#121212]/70 uppercase tracking-wider mb-2">
                Project Title & Description
              </label>
              <input
                type="text"
                placeholder="e.g., Cyberpunk Fashion Film Color Grade"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] mb-3 transition-colors placeholder:text-[#121212]/40"
              />
              <textarea
                rows={3}
                placeholder="Describe your creative process, software used, challenges faced..."
                className="w-full px-4 py-3 rounded-xl bg-[#F4F5F0] border border-black/15 text-[#121212] text-sm focus:outline-none focus:border-[#E32726] transition-colors placeholder:text-[#121212]/40"
              />
            </div>

            <button className="w-full py-4 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-[#E32726]/25 cursor-pointer">
              Share Your Project
            </button>
          </div>
        </div>
      )}

      {/* 5. STUDENT PROJECTS FEED TAB */}
      {activeTab === 'projects' && (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/10 pb-4">
            <div>
              <h2 className="font-['Limelight',cursive] text-3xl sm:text-4xl text-[#121212] uppercase tracking-tight">Featured Student Projects</h2>
              <p className="text-xs text-[#121212]/60 font-sans">Created, edited, and produced by Visual X student creators</p>
            </div>
            <button
              onClick={() => handleTabChange('share')}
              className="px-5 py-2.5 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold uppercase tracking-wider shadow-md shadow-[#E32726]/20 cursor-pointer"
            >
              + Share Yours
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentShowcase.map((item, i) => (
              <div key={i} className="bg-white border border-black/10 rounded-3xl p-4 space-y-3 shadow-md hover:border-[#E32726] transition-all">
                <ImagePlaceholder
                  title={item.title}
                  subtitle={`By ${item.author}`}
                  aspect={item.aspect}
                  theme="light"
                  imageSrc={item.imageSrc}
                  className="rounded-2xl"
                />
                <div className="flex items-center justify-between pt-1 font-sans">
                  <div>
                    <h4 className="font-['Limelight',cursive] text-base tracking-wide text-[#121212] uppercase">{item.title}</h4>
                    <p className="text-xs text-[#121212]/60">{item.author}</p>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#F4F5F0] border border-black/10 text-[#E32726] uppercase">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
