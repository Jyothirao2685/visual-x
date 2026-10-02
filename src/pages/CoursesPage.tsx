import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Film, Palette, Volume2, MonitorPlay, Sparkles, Bot, Check, ArrowRight } from 'lucide-react';
import { ImagePlaceholder } from '../components/ImagePlaceholder';

export const CoursesPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const courses = [
    {
      id: 'video-editing',
      category: 'video-editing',
      badge: 'Video Editing',
      icon: Film,
      title: 'Turn Footage Into Stories.',
      description: 'Learn the art of storytelling through video. Understand editing techniques, transitions, pacing, colour, sound, and creative storytelling.',
      modules: [
        'Basic to advanced editing',
        'Storytelling & narrative flow',
        'Transitions & pacing',
        'Visual effects & montage',
        'Colour correction & grading',
        'Audio syncing & layering',
        'Professional studio workflow',
      ],
      aspect: '16/9' as const,
      placeholderTitle: 'Video Editing Masterclass',
      imageSrc: '/assets/course-video.jpg',
    },
    {
      id: 'graphic-design',
      category: 'graphic-design',
      badge: 'Graphic Designing (Photoshop & Illustrator)',
      icon: Palette,
      title: 'Design Ideas That Speak.',
      description: 'Learn how to communicate through colours, typography, images, layouts, and creativity with Adobe Photoshop and Illustrator.',
      modules: [
        'Design principles & hierarchy',
        'Colour theory & combinations',
        'Editorial typography & grid systems',
        'Brand identity development',
        'Cinematic poster compositions',
        'Social media visual direction',
        'Creative layout architecture',
      ],
      aspect: '16/9' as const,
      placeholderTitle: 'Graphic Design Principles & Layouts',
      imageSrc: '/assets/course-design.jpg',
    },
    {
      id: 'audio',
      category: 'audio',
      badge: 'Audio & Sound Architecture',
      icon: Volume2,
      title: 'Feel the Power of Sound.',
      description: 'Audio can completely change the emotion of a visual. Learn how music, sound effects, voice, and audio levels work together to create powerful content.',
      modules: [
        'Audio levels & mastering',
        'Sound effects & Foley design',
        'Cinematic score placement',
        'Voice enhancement & cleanup',
        'Spatial sound design',
        'Emotional audio selection',
      ],
      aspect: '16/9' as const,
      placeholderTitle: 'Sound Design & Audio Engineering',
      imageSrc: '/assets/course-audio.jpg',
    },
    {
      id: 'premiere-pro',
      category: 'premiere-pro',
      badge: 'Adobe Premiere Pro & After Effects',
      icon: MonitorPlay,
      title: 'Master Professional Video Editing & Motion.',
      description: 'Learn Adobe Premiere Pro and After Effects to understand how professional editors organize, edit, and animate visual projects. From basic cuts to advanced multi-layer motion graphics workflows.',
      modules: [
        'Interface and workspace setup',
        'Timeline organization & shortcut agility',
        'Kinetic transitions & effects',
        'After Effects motion integration',
        'Lumetri color correction & LUTs',
        'Dynamic audio editing',
        'High-resolution export pipelines',
      ],
      aspect: '16/9' as const,
      placeholderTitle: 'Adobe Premiere Pro Professional Workflow',
      imageSrc: '/assets/course-premiere.jpg',
    },
    {
      id: 'creative-courses',
      category: 'creative-courses',
      badge: 'Pre-Production & Creative Direction',
      icon: Sparkles,
      title: 'Pre-Production: From Idea to Script to Frame.',
      description: 'Creativity is more than learning one software. Our pre-production courses guide creators through scripting, moodboarding, concept art, shot lists, and visual directing.',
      modules: [
        'Visual storytelling architecture',
        'Concept development & moodboarding',
        'Screenplay & script breakdown',
        'Storyboarding & shot planning',
        'Camera handling & lighting setups',
        'Creative problem-solving on set',
      ],
      aspect: '16/9' as const,
      placeholderTitle: 'Creative Direction & Concept Ideation',
      imageSrc: '/assets/course-creative.jpg',
    },
    {
      id: 'ai-tools',
      category: 'ai-tools',
      badge: 'AI Tools in Pre-Production',
      icon: Bot,
      title: 'Create Smarter With AI.',
      description: 'The future of creativity is changing. Learn how Artificial Intelligence helps you generate ideas, craft generative storyboards, accelerate editing, and streamline studio workflows.',
      modules: [
        'AI for content ideation',
        'Generative storyboard tools',
        'AI video and frame manipulation',
        'AI productivity & editing shortcuts',
        'Ethical creative AI workflows',
      ],
      aspect: '16/9' as const,
      placeholderTitle: 'AI Creative Workflows & Generative Media',
      imageSrc: '/assets/course-ai.jpg',
    },
  ];

  const filteredCourses = activeFilter === 'all'
    ? courses
    : courses.filter((c) => c.category === activeFilter);

  return (
    <div className="bg-[#121212] text-[#e2e1d3] min-h-screen py-24 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto space-y-20">
      {/* Hero */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-10">
        <span className="text-xs font-mono font-bold text-[#E32726] tracking-widest uppercase block">
          CURRICULUM & MASTERCLASSES
        </span>
        <h1 className="font-['Anton',sans-serif] text-[clamp(2.5rem,6vw,5rem)] uppercase tracking-tight text-[#e2e1d3] leading-none">
          Master Practical Creative Skills.
        </h1>
        <p className="text-[#e2e1d3]/80 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
          Structured learning pathways built by real editors, directors, and creators. Focused on pre-production, hands-on execution, and technical mastery across Adobe tools.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {[
            { id: 'all', label: 'All Courses' },
            { id: 'video-editing', label: 'Video Editing' },
            { id: 'graphic-design', label: 'Graphic Designing' },
            { id: 'audio', label: 'Audio' },
            { id: 'premiere-pro', label: 'Premiere Pro' },
            { id: 'creative-courses', label: 'Creative Courses' },
            { id: 'ai-tools', label: 'AI Tools' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-[#E32726] text-white shadow-md shadow-[#E32726]/30'
                  : 'bg-white/5 text-[#e2e1d3]/70 hover:text-white border border-[#e2e1d3]/15'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Courses List */}
      <section className="space-y-10">
        {filteredCourses.map((course) => {
          const Icon = course.icon;
          return (
            <article
              key={course.id}
              id={course.id}
              className="scroll-mt-28 bg-[#181818] border border-[#e2e1d3]/15 rounded-3xl p-8 sm:p-12 transition-all hover:border-[#E32726] shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#121212] border border-[#e2e1d3]/20 text-[#E32726] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E32726]">
                      {course.badge}
                    </span>
                  </div>

                  <h2 className="font-['Anton',sans-serif] text-2xl sm:text-4xl text-[#e2e1d3] uppercase tracking-tight">
                    {course.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#e2e1d3]/80 leading-relaxed font-sans">
                    {course.description}
                  </p>

                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#e2e1d3]">
                      What You'll Learn:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {course.modules.map((m, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-xs text-[#e2e1d3]/80 font-sans">
                          <span className="w-4 h-4 rounded-full bg-[#E32726]/20 text-[#E32726] flex items-center justify-center flex-shrink-0">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <Link
                      to="/plans"
                      className="px-6 py-3 rounded-full bg-[#E32726] hover:bg-[#c9201f] text-white text-xs font-bold tracking-wider uppercase inline-flex items-center gap-2 shadow-lg shadow-[#E32726]/25 transition-all hover:scale-105"
                    >
                      <span>Enroll With Plan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <ImagePlaceholder
                    title={course.placeholderTitle}
                    subtitle={`${course.badge} practical workshop session`}
                    aspect={course.aspect}
                    theme="dark"
                    imageSrc={course.imageSrc}
                    className="rounded-2xl"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
