/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, Monitor, LineChart, Sparkles, Receipt, Check, FileCheck, Layers, Eye, Smartphone } from 'lucide-react';
import { useState } from 'react';

export default function WhatsIncluded() {
  const [activeTab, setActiveTab] = useState<'curriculum' | 'classroom' | 'tracking' | 'ai' | 'business'>('curriculum');

  const features = {
    curriculum: {
      title: "600-Lesson Multi-Age Curriculum",
      description: "A comprehensive digital ESL curriculum covering 6 complete CEFR levels (Pre-A1 to C2). Divided into 10 structured themed units per level, with specialized learning tracks optimized beautifully for Kids, Teens, and Career Adults.",
      bullets: [
        "Fully indexed grammar structures, vocabulary grids, and speaking tasks",
        "Includes specialized modules: Conversational, IELTS Prep, Business English",
        "Modern cultural topics that trigger enthusiastic student discussions"
      ],
      mockTitle: "Curriculum Repository Preview",
      mockup: (
        <div className="space-y-3 font-mono text-[10px] text-charcoal">
          <div className="flex justify-between items-center bg-sand p-2 rounded border border-border-gray">
            <span className="font-bold">📚 CEFR LEVEL LIST (600+ Lessons)</span>
            <span className="bg-olive text-white px-2 py-0.5 rounded text-[8px] uppercase">Indexed</span>
          </div>
          <div className="space-y-2 max-h-[220px] overflow-y-auto">
            <div className="bg-white p-2.5 rounded border border-border-gray/70">
              <div className="flex justify-between font-bold">
                <span>🌟 Pre-A1: Phonics & Greetings (Kids)</span>
                <span className="text-olive">100 Lessons</span>
              </div>
              <p className="text-[9px] text-taupe font-sans mt-1">10 themed Units: Colors, My House, Animals, Active Play.</p>
            </div>
            <div className="bg-white p-2.5 rounded border border-olive/30 shadow-sm border-l-4 border-l-olive">
              <div className="flex justify-between font-bold text-olive">
                <span>⚡ B2: Advanced Speculation & Cause (Adults)</span>
                <span>120 Lessons</span>
              </div>
              <p className="text-[9px] text-taupe font-sans mt-1">10 themed Units: Extreme Environments, Modern Society, AI Ethics.</p>
            </div>
            <div className="bg-white p-2.5 rounded border border-border-gray/70">
              <div className="flex justify-between font-bold">
                <span>📊 C1: Corporate Communication (Business)</span>
                <span className="text-olive">80 Lessons</span>
              </div>
              <p className="text-[9px] text-taupe font-sans mt-1">Focused negotiations, formal briefings, persuasive rhetoric.</p>
            </div>
          </div>
        </div>
      )
    },
    classroom: {
      title: "Shielded Classroom Viewer & Screensharing Screen",
      description: "A zero-latency, high-performance slide and activity viewer built for flawless Zoom, Teams, or Skype screensharing. Shield student views from private developer teacher guides and next-slide prompts while offering fully interactive widgets.",
      bullets: [
        "Shielded layout hides private classroom lesson keys from student",
        "Plays native Google Slides, Canva, Genially, Wordwall, & Edpuzzle",
        "Frictionless control: trigger active slide annotations & audio files instantly"
      ],
      mockTitle: "Shielded Screen Presenter Panel",
      mockup: (
        <div className="space-y-3 font-sans text-xs text-charcoal">
          <div className="bg-charcoal text-white p-2 rounded flex justify-between items-center">
            <span className="text-[9px] font-mono tracking-widest text-emerald-400 font-bold uppercase">● PRESENTING LIVE VIEW</span>
            <span className="bg-terracotta text-white px-1.5 py-0.5 rounded text-[8px] font-mono font-bold">SHIELDED ACTIVE</span>
          </div>
          <div className="border border-border-gray bg-[#FAF9F5] p-3 rounded-lg flex gap-3">
            <div className="w-2/3 space-y-2 border-r border-border-gray pr-3">
              <div className="aspect-video bg-sand/80 rounded border border-border-gray flex flex-col items-center justify-center text-center p-2 relative">
                <span className="text-[8px] absolute top-1 left-1 bg-olive text-white px-1 rounded uppercase tracking-widest font-mono scale-90">STUDENT VIEW</span>
                <span className="text-xs font-bold font-display">B2 - Vocabulary Puzzle</span>
                <p className="text-[8px] text-taupe mt-1">Match: "Vigilant" & "Cautious"</p>
              </div>
            </div>
            <div className="w-1/3 flex flex-col justify-between">
              <div>
                <span className="text-[8px] uppercase tracking-wider font-mono font-bold text-taupe">Teacher Quick Cue</span>
                <p className="text-[9px] text-[#444] font-medium leading-tight mt-1">Check the student's assimilation of word suffixes ('-ant', '-ous').</p>
              </div>
              <div className="h-4 bg-terracotta/10 text-terracotta text-[8px] font-bold text-center flex items-center justify-center rounded">
                Next Slide Tip Locked 🔒
              </div>
            </div>
          </div>
        </div>
      )
    },
    tracking: {
      title: "Instant Session Feedback Logs & Student Progress",
      description: "Say goodbye to spreadsheets. Submit comprehensive lesson evaluation summaries in three clicks immediately following a tutorial. Generate beautiful PDF performance progress charts that parents can view on any mobile device.",
      bullets: [
        "Record student grammar, spelling, fluency, and pronunciation targets",
        "Download formatted summaries for instant WhatsApp or email sharing",
        "Integrated CEFR placement testing system to assign exact starting levels"
      ],
      mockTitle: "Session Summary Dashboard",
      mockup: (
        <div className="space-y-3 font-sans text-xs text-charcoal">
          <div className="p-2 bg-sand rounded border border-border-gray flex justify-between items-center">
            <span className="font-bold text-[10px]">Student Progress: Sarah K.</span>
            <span className="text-[9px] text-olive font-bold">14 Lessons Logs Complete</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white p-2 rounded border border-border-gray/60 text-center">
              <span className="text-[9px] text-taupe font-mono">Fluency</span>
              <p className="text-xs font-extrabold text-olive mt-0.5">8.5/10</p>
            </div>
            <div className="bg-white p-2 rounded border border-border-gray/60 text-center">
              <span className="text-[9px] text-taupe font-mono">Grammar</span>
              <p className="text-xs font-extrabold text-olive mt-0.5">7.2/10</p>
            </div>
            <div className="bg-white p-2 rounded border-l-4 border-l-terracotta bg-terracotta/5 border border-border-gray/60 text-center">
              <span className="text-[9px] text-taupe font-mono">Pronunciation</span>
              <p className="text-xs font-extrabold text-terracotta mt-0.5">6.8/10</p>
            </div>
          </div>
          <div className="bg-white p-2 rounded border border-border-gray/70">
            <span className="text-[9px] uppercase tracking-widest text-taupe font-mono block">Recent Log Feedback Comment:</span>
            <p className="text-[10px] italic leading-relaxed text-charcoal mt-1">
              "Sarah was excellent during past deduction roleplay, but struggling to drop weak /t/ stops in 'must've'."
            </p>
          </div>
        </div>
      )
    },
    ai: {
      title: "Smart AI Generators & Assistants",
      description: "An AI Copilot trained specifically on the CEFR curriculum structure. Instantly generate context-appropriate lesson extensions, customize grammar worksheets, assemble reading exercises based on your student's hobbies, or consult our teaching assistant bot.",
      bullets: [
        "Generate custom reading exercises focused on student's specific hobbies",
        "Built-in CEFR vocabulary and dialogue creator tool",
        "Dynamic teaching helper bot for last-minute classroom questions"
      ],
      mockTitle: "Copilot AI Playground",
      mockup: (
        <div className="space-y-2 font-mono text-[9px] text-charcoal">
          <div className="bg-olive text-white p-1.5 rounded flex items-center justify-between">
            <span className="font-bold">✨ AI LESSON EXTENSION ENGINE</span>
            <span className="text-[7px] text-sand/80">Model: Gemini @ TTE</span>
          </div>
          <div className="p-2 bg-white rounded border border-border-gray/70 text-left">
            <span className="text-zinc-400">Prompt:</span>
            <p className="text-[#333] font-sans font-semibold mt-0.5">"Create a 5-sentence B2 reading about skateboarding using modal verbs of deduction."</p>
          </div>
          <div className="p-2 bg-[#EDFAF2] border border-emerald-300 rounded text-left font-sans text-[9px] text-emerald-950 space-y-1">
            <span className="font-bold text-emerald-800 font-mono block">Response Drafted (5.2s):</span>
            <p className="leading-relaxed">
              "Tom is limping on his way back from the skatepark. He **must have fallen** trying a new kickflip. His skateboard deck looks scratched, so it **might have slipped** out from his feet. He **could have hurt** his knee, but he is laughing so it **can't have been** a premium injury..."
            </p>
          </div>
        </div>
      )
    },
    business: {
      title: "Frictionless CRM & Business Tracking Tools",
      description: "Manage your independent tutorial business natively. Keep list directories of active clients, track monthly lessons completed, monitor expected payouts and earnings trajectories, and analyze scheduling density over past months.",
      bullets: [
        "Keep student email records, parent contacts, and billing metrics",
        "Tracks class completed vs invoice logs securely",
        "View clean visual performance reports to optimize monthly scheduling hours"
      ],
      mockTitle: "Tutor Admin Business Hub",
      mockup: (
        <div className="space-y-3 font-sans text-xs text-charcoal">
          <div className="flex justify-between items-center bg-sand p-2 rounded border border-border-gray">
            <span className="font-bold text-[10px] font-mono uppercase text-olive">💼 Financial Earnings Log</span>
            <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-400 px-1.5 rounded">Active Month</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white p-2.5 rounded border border-border-gray/70">
              <span className="text-[9px] text-taupe font-mono uppercase">Earning This Month</span>
              <p className="text-base font-extrabold text-charcoal mt-0.5">$2,840.00</p>
              <span className="text-[9px] font-mono text-emerald-600 font-bold block mt-1">↑ +12.5% vs April</span>
            </div>
            <div className="bg-white p-2.5 rounded border border-border-gray/70">
              <span className="text-[9px] text-taupe font-mono uppercase font-semibold">Total Classes Taught</span>
              <p className="text-base font-extrabold text-charcoal mt-0.5">82 sessions</p>
              <span className="text-[9px] font-mono text-taupe block mt-1">Avg Rate: $34.60/hr</span>
            </div>
          </div>
          <div className="h-6 bg-olive text-white/95 text-[9px] font-semibold text-center flex items-center justify-center rounded">
            Next direct payout transfer estimated: Monday 9:00 AM
          </div>
        </div>
      )
    }
  };

  return (
    <section id="included" className="bg-sand pt-16 pb-20 border-b border-border-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-[#FFF] bg-terracotta px-3 py-1.5 rounded-full uppercase inline-block font-display">
            The Complete Toolkit
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight font-display">
            What's inside The Tutor Resource?
          </h2>
          <p className="text-sm text-taupe leading-relaxed font-sans font-medium">
            Explore the main feature suites engineered specifically around how independent ESL teachers actually interact with online classrooms.
          </p>
        </div>

        {/* Desktop Tab controls */}
        <div className="flex flex-wrap lg:flex-nowrap justify-center gap-2 mt-12 bg-cream p-1.5 rounded-2xl border border-border-gray/70 max-w-4xl mx-auto">
          {(Object.keys(features) as Array<keyof typeof features>).map((key) => {
            const tabName = key.charAt(0).toUpperCase() + key.slice(1);
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex-grow text-center py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-olive text-white shadow-md'
                    : 'text-taupe hover:text-charcoal hover:bg-sand'
                }`}
              >
                {tabName === 'Tracking' ? 'Student Tracking' : tabName === 'Ai' ? 'AI Copilot' : tabName === 'Business' ? 'Business Tools' : tabName}
              </button>
            );
          })}
        </div>

        {/* Feature Display Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10 items-center max-w-6xl mx-auto">
          
          {/* Active Feature Contents (Left Column) */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-charcoal font-display tracking-tight leading-tight">
              {features[activeTab].title}
            </h3>
            <p className="text-sm sm:text-base text-taupe leading-relaxed font-sans font-medium">
              {features[activeTab].description}
            </p>

            {/* Bullet Points */}
            <ul className="space-y-3 pt-2">
              {features[activeTab].bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-sm font-sans font-medium text-charcoal">
                  <span className="w-5 h-5 rounded-full bg-olive/10 text-olive flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex items-center gap-4">
              <a
                href="#pricing"
                className="bg-terracotta text-white px-6 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase hover:bg-terracotta-dark shadow-md transition-all cursor-pointer"
              >
                Start Free with {activeTab} &rarr;
              </a>
            </div>
          </div>

          {/* Screenshot / Simulated Mockup Card (Right Column) */}
          <div className="lg:col-span-6 bg-[#FAF9F5] p-6 rounded-2xl border border-border-gray shadow-xl relative overflow-hidden group">
            
            {/* Design window chrome */}
            <div className="flex items-center justify-between pb-3.5 border-b border-border-gray/70 mb-4 select-none">
              <div className="flex items-center gap-1.5 font-sans">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                <span className="text-[10px] font-mono text-zinc-400 font-bold tracking-wider ml-1">
                  FEATURES / {activeTab.toUpperCase()}
                </span>
              </div>
              <span className="text-[10px] font-mono text-taupe font-bold tracking-widest lowercase italic">
                {features[activeTab].mockTitle}
              </span>
            </div>

            {/* Live mockup content rendering depending on active tab */}
            <div className="bg-cream rounded-xl p-4 sm:p-5 border border-border-gray shadow-inner min-h-[240px] flex flex-col justify-center">
              {features[activeTab].mockup}
            </div>

            {/* Aesthetic badge overlaying mockup */}
            <div className="absolute top-2 right-2 bg-charcoal text-white text-[8px] font-bold font-mono px-2 py-0.5 rounded tracking-wide uppercase shadow p-1 pointer-events-none">
              Verified WebP Mockup
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
