/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, Pause, RefreshCw, Volume2, Maximize, UserCheck, Smartphone, Check, Sparkles, Navigation } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function DemoWalkthrough() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeSegment, setActiveSegment] = useState(0);

  const segments = [
    {
      timeRange: "0s - 10s",
      start: 0,
      end: 10,
      title: "Meet the Founder David",
      script: "\"Hi, I'm David. I built The Tutor Resource because I got completely exhausted trying to teach ESL online with seven browser tabs, PDFs, and WhatsApp open all at once.\"",
      visualDescription: "David on-camera in his classroom studio, warm neutrals, introducing his motivation."
    },
    {
      timeRange: "10s - 25s",
      start: 10,
      end: 25,
      title: "The 600-Lesson Catalog",
      script: "\"Here's the curriculum catalog — 600 comprehensive lessons, completely indexed by CEFR levels from Pre-A1 kids to C2 business professionals. Just select a lesson and go.\"",
      visualDescription: "Interactive scrolling view of the TTE dashboard showcasing lessons, themed units, and teacher slide companions."
    },
    {
      timeRange: "25s - 45s",
      start: 25,
      end: 45,
      title: "In-App Lesson Viewer",
      script: "\"When it's time to teach, I just click play. The lesson slides display instantly in front of you. My teaching cues and student notes are directly on-screen, and logging class progress is a single click.\"",
      visualDescription: "An elegant interactive classroom whiteboard preview, drawing tools, vocabulary cards, and teacher checklist in action."
    },
    {
      timeRange: "45s - 65s",
      start: 45,
      end: 65,
      title: "Log Feedback Automatically",
      script: "\"This is where the real magic is. Every feedback lesson is logged automatically. You can track student progress across grammar, pronunciation, and reading, generating immediate, professional reports.\"",
      visualDescription: "Dynamic progress graph and homework tracker rendering automated PDF summary sheets for parent WhatsApp sharing."
    },
    {
      timeRange: "65s - 80s",
      start: 65,
      end: 80,
      title: "Smart AI Generators",
      script: "\"When a student needs bespoke homework or secondary reading materials on custom topics, our copilot AI generators craft custom, beautifully-formatted exercises in just 5 seconds.\"",
      visualDescription: "AI generator receiving prompts and outputting customized worksheets instantly formatted with correct CEFR-B2 modals of past speculation."
    },
    {
      timeRange: "80s - 90s",
      start: 80,
      end: 90,
      title: "David: Start Free Today",
      script: "\"Start completely free. No credit card required. Put the material to the test in your very next classroom session and feel the difference of teaching out of one single tab.\"",
      visualDescription: "David back on camera with a friendly smile, waving and pointing to the Start Free button."
    }
  ];

  // Tick the simulated video playback
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 1;
          if (next >= 90) {
            setIsPlaying(false);
            return 0;
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Sync current time with active segment
  useEffect(() => {
    const currentSegmentIndex = segments.findIndex(
      (seg) => currentTime >= seg.start && currentTime < seg.end
    );
    if (currentSegmentIndex !== -1) {
      setActiveSegment(currentSegmentIndex);
    }
  }, [currentTime]);

  const handleSegmentClick = (index: number) => {
    setActiveSegment(index);
    setCurrentTime(segments[index].start);
    setIsPlaying(true);
  };

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setCurrentTime(0);
    setActiveSegment(0);
    setIsPlaying(false);
  };

  return (
    <section id="demo" className="bg-sand pt-16 pb-20 border-b border-border-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-terracotta uppercase block font-display">
            Interactive Walkthrough
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight font-display">
            See The Tutor Resource in Action (90s Demo)
          </h2>
          <p className="text-sm text-taupe leading-relaxed font-sans font-medium">
            David recorded this authentic walkthrough to show exactly how he manages his 22 weekly online ESL sessions inside a single tab.
          </p>
        </div>

        {/* Interactive Walkthrough Viewport Wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 items-stretch">
          
          {/* Timeline / Segments Selector (Left Column) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-taupe mb-2">
                Walkthrough Navigation Steps
              </h3>
              {segments.map((segment, index) => {
                const isActive = activeSegment === index;
                return (
                  <button
                    key={index}
                    onClick={() => handleSegmentClick(index)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-center gap-4 ${
                      isActive
                        ? 'bg-olive text-white border-olive shadow-md'
                        : 'bg-cream text-charcoal border-border-gray/70 hover:bg-white hover:border-taupe'
                    }`}
                  >
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                      isActive ? 'bg-white text-olive' : 'bg-sand text-taupe'
                    }`}>
                      {index + 1}
                    </span>
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs sm:text-sm tracking-tight truncate leading-none">
                          {segment.title}
                        </span>
                        <span className={`font-mono text-[10px] shrink-0 ${isActive ? 'text-white/80' : 'text-taupe'}`}>
                          {segment.timeRange}
                        </span>
                      </div>
                      <p className={`text-[11px] leading-tight mt-1 truncate ${isActive ? 'text-white/80' : 'text-taupe'}`}>
                        {segment.script}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="bg-cream border border-border-gray/70 p-4 rounded-2xl flex items-center justify-between text-xs">
              <span className="font-semibold text-charcoal">Prefer a regular video?</span>
              <a
                href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                target="_blank"
                rel="noreferrer"
                referrerPolicy="no-referrer"
                className="text-terracotta hover:underline font-bold flex items-center gap-1.5"
              >
                Watch on YouTube &rarr;
              </a>
            </div>
          </div>

          {/* Interactive Loom Video Simulator Board (Right Column) */}
          <div className="lg:col-span-7 flex flex-col bg-white rounded-2xl border border-border-gray shadow-xl overflow-hidden min-h-[440px]">
            
            {/* Presentation Video Window Canvas */}
            <div className="relative flex-grow bg-[#1E1E1E] flex flex-col justify-between p-6 overflow-hidden">
              
              {/* Overlay: Presenter Video Circle */}
              <div 
                className="absolute top-4 left-4 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-terracotta bg-cover bg-center overflow-hidden shadow-lg z-10 transition-all cursor-pointer hover:scale-105"
                title="David on Loom Camera"
                onClick={() => alert("David: 'The Tutor Resource has changed how I teach forever. No more pre-planning stress!'")}
              >
                {/* Fallback avatar style inside box */}
                <div className="w-full h-full bg-sand flex flex-col items-center justify-center text-charcoal text-center p-1">
                  <UserCheck className="w-6 h-6 text-olive" />
                  <span className="text-[7px] font-bold uppercase tracking-tight text-olive leading-none mt-1">David (Live)</span>
                </div>
              </div>

              {/* Simulation viewscreen based on active segments */}
              <div className="flex-grow flex flex-col items-center justify-center mt-6 text-center text-white space-y-4 px-2 select-none">
                
                {activeSegment === 0 && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto border border-white/20">
                      <Volume2 className="w-8 h-8 text-terracotta" />
                    </div>
                    <div className="max-w-md">
                      <span className="text-[10px] bg-terracotta text-white font-mono px-2 py-0.5 rounded font-bold uppercase">SECTION INTRO</span>
                      <h4 className="text-base sm:text-lg font-bold tracking-tight font-display text-sand mt-2">Opening Remarks</h4>
                      <p className="text-xs text-white/70 leading-relaxed mt-1">Founder David explains how building a structured ESL curriculum saved his sanity.</p>
                    </div>
                  </div>
                )}

                {activeSegment === 1 && (
                  <div className="space-y-3 animate-fadeIn w-full max-w-sm">
                    <div className="bg-charcoal p-4 rounded-xl border border-white/10 text-left space-y-2">
                      <div className="flex items-center justify-between pb-2 border-b border-white/10">
                        <span className="text-[10px] font-mono font-bold text-terracotta">THE TUTOR RESOURCE CATALOG</span>
                        <span className="text-[10px] text-zinc-500 font-mono">600 Lessons</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[9px] font-semibold text-zinc-300">
                        <div className="bg-white/5 p-1.5 rounded border border-white/5">Kids Course: Pre-A1</div>
                        <div className="bg-white/5 p-1.5 rounded border border-white/5">Teen Course: A2 - B1</div>
                        <div className="bg-white/5 p-1.5 rounded border border-white/10 text-white font-bold bg-olive/30">Adult Course: B2 - C1</div>
                        <div className="bg-white/5 p-1.5 rounded border border-white/5">IELTS Prep Module</div>
                      </div>
                    </div>
                    <span className="text-[10px] text-white/60 block">Showing Curriculum Layout</span>
                  </div>
                )}

                {activeSegment === 2 && (
                  <div className="space-y-2 animate-fadeIn py-4 w-full max-w-sm">
                    <div className="bg-charcoal p-4 rounded-xl border border-white/10 text-left space-y-2">
                      <div className="h-2 bg-gradient-to-r from-olive to-terracotta rounded" />
                      <div className="text-[10px] text-zinc-300 font-mono flex justify-between">
                        <span>Lesson Viewer Live: B2.L4</span>
                        <span className="text-emerald-400">● 1-on-1 Connected</span>
                      </div>
                      <div className="text-xs font-bold text-white mt-1">Sentence Builder Drill Mode:</div>
                      <div className="bg-white/5 p-2 rounded text-[10px] leading-relaxed italic text-zinc-300 border-l-2 border-terracotta">
                        "She was not in class tomorrow. She must have missed her train."
                      </div>
                    </div>
                  </div>
                )}

                {activeSegment === 3 && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="bg-charcoal p-4 rounded-xl border border-white/10 text-left max-w-xs space-y-2 mx-auto">
                      <div className="flex justify-between items-center bg-white/5 p-2 rounded">
                        <span className="text-[10px] text-white font-bold">Vocabulary: Speculate</span>
                        <span className="text-[10px] text-emerald-400 font-mono">Pass 👍</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/5 p-2 rounded">
                        <span className="text-[10px] text-white font-bold">Grammar: Past Modals</span>
                        <span className="text-[10px] text-yellow-400 font-mono">Review ⚠️</span>
                      </div>
                      <div className="text-[9px] text-zinc-400 text-center">Session Progress metrics generated instantly.</div>
                    </div>
                  </div>
                )}

                {activeSegment === 4 && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="bg-emerald-950/40 p-3 rounded-lg border border-emerald-500/30 text-left max-w-sm">
                      <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold">
                        <Sparkles className="w-4 h-4" /> AI Homework Engine
                      </div>
                      <p className="text-[10px] text-emerald-200 mt-1">
                        "Drafted reading assignment on: Cybernetic Ecosystems in CEFR-B2 dialect. Modal frequency: 5x."
                      </p>
                    </div>
                  </div>
                )}

                {activeSegment === 5 && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="w-12 h-12 bg-olive rounded-full flex items-center justify-center mx-auto text-white font-bold font-serif text-lg">
                      T
                    </div>
                    <p className="text-xs text-white/85 max-w-xs italic">
                      "I'm confident this template fits exactly how you run your business. Join us today."
                    </p>
                  </div>
                )}

              </div>

              {/* Subtitle Teleprompter Area */}
              <div className="bg-black/40 border border-white/15 p-3 rounded-xl backdrop-blur-sm">
                <p className="text-[9px] font-bold text-terracotta uppercase tracking-[0.25em] font-mono leading-none">Founder Voice Playback Transcript</p>
                <p className="text-xs sm:text-xs text-stone-200 font-sans mt-1.5 leading-normal min-h-[36px] font-medium">
                  {segments[activeSegment].script}
                </p>
              </div>

            </div>

            {/* Video Control Bar Chrome */}
            <div className="bg-sand/60 px-4 py-3 border-t border-border-gray flex items-center justify-between text-charcoal font-mono text-[10px] font-bold select-none">
              
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePlayToggle}
                  className="w-8 h-8 rounded-full bg-olive text-white flex items-center justify-center hover:bg-olive-dark transition-all cursor-pointer shadow-sm"
                  title={isPlaying ? "Pause Demo" : "Play Demo"}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 text-white" />
                  ) : (
                    <Play className="w-4 h-4 fill-white text-white translate-x-0.5" />
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="p-1 rounded text-taupe hover:text-charcoal transition-colors hover:bg-white/60"
                  title="Reset Playback"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Progress Bar Timeline */}
              <div className="flex-grow mx-4 relative h-1.5 bg-border-gray/70 rounded-full overflow-hidden cursor-pointer">
                <div 
                  className="absolute left-0 top-0 bottom-0 bg-terracotta rounded-full transition-all duration-300"
                  style={{ width: `${(currentTime / 90) * 100}%` }}
                />
              </div>

              {/* Timestamp */}
              <div className="flex items-center gap-1 shrink-0 text-taupe uppercase tracking-widest text-[9px]">
                <span>00:{currentTime.toString().padStart(2, '0')}</span>
                <span>/</span>
                <span>01:30</span>
              </div>

            </div>

          </div>

        </div>

        {/* CTA Repeater below Walkthrough */}
        <div className="mt-14 text-center">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 bg-terracotta text-white px-8 py-3.5 rounded-full text-base font-bold hover:bg-terracotta-dark shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            Start Free &rarr;
          </a>
          <span className="block mt-2 font-mono text-[9px] text-taupe uppercase tracking-wider">No credit card required. start your free 30-day trial in 60 seconds.</span>
        </div>

      </div>
    </section>
  );
}
