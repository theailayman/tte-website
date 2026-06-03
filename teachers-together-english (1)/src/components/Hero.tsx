/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle, ChevronLeft, ChevronRight, Play, FileText, Check, Settings, HelpCircle, User } from 'lucide-react';

export default function Hero() {
  // Slide state inside simulated classroom
  const [currentSlide, setCurrentSlide] = useState(0);
  const [teacherNotes, setTeacherNotes] = useState('Sarah loves tech topics. Focus on "must have been" & "needn\'t have" during roleplays.');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiOutput, setAiOutput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const slides = [
    {
      title: "Speculation & Hypothesis (B2)",
      concept: "Modals of Deduction in the Past",
      elements: [
        { type: "rule", text: "MUST HAVE + Past Participle = 99% certain something occurred" },
        { type: "example", text: "The door was unlocked; they must have forgotten to lock it." },
        { type: "rule", text: "MIGHT/COULD HAVE + Past Participle = Possible scenario" },
        { type: "example", text: "She didn't answer. She might have been driving." }
      ],
      interactivePrompt: "Discuss: What's the strangest mystery you've read about?",
      badge: "Grammar Core"
    },
    {
      title: "Interactive Grammar Challenge",
      concept: "Drag & click standard reconstruction",
      elements: [
        { type: "exercise", text: "Complete: 'He came home soaking wet. It ___________ (rain) heavily.'" },
        { type: "options", text: ["must have been raining", "could rain", "should have rained", "must to rain"] }
      ],
      interactivePrompt: "Ask the student to justify their answer before revealing.",
      badge: "Real-time Drill"
    },
    {
      title: "The Locked-Room Mystery",
      concept: "Practical Application / Roleplaying",
      elements: [
        { type: "roleplay", text: "The billionaire's diamond vanished from a locked safe. Only the chef, butler, and painter were in the villa." },
        { type: "hint", text: "Construct 3 statements about suspects using past modals." }
      ],
      interactivePrompt: "Listen carefully for pronunciation on contracted modals ('musta', 'mighta').",
      badge: "Speak Out"
    }
  ];

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleGenerateAi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    setAiOutput('Analyzing B2 Speculation lesson structure...');
    
    setTimeout(() => {
      const responses: Record<string, string> = {
        default: `Here is a custom warm-up prompt for Sarah:
"Imagine you wake up and your phone has zero apps on it, but the battery is at 100%. Use modal verbs of deduction to discuss what might have happened overnight."

Recommended homework: Assign Exercise 4 (Page B2.04), and ask Sarah to write 5 mystery sentences.`
      };
      
      const query = aiPrompt.toLowerCase();
      let matched = responses.default;
      if (query.includes('homework') || query.includes('exercise')) {
        matched = `Dynamic Homework Created for Sarah:
"Create a 150-word story about walking into an antique shop and hearing a grandfather clock ticking backward. Use at least 4 past deduction modals: must have, can't have, might have, could have."`;
      } else if (query.includes('pronunciation') || query.includes('speak')) {
        matched = `Interactive Pronunciation Drill:
1. Modal contractions: 'must've' -> /mʌstə/, 'might've' -> /maɪtə/.
2. Sentence: "They must've been swimming." Have student repeat with focus on weak form of 'been' /bɪn/.`;
      }
      
      setAiOutput(matched);
      setIsGenerating(false);
    }, 900);
  };

  const handlePredefinedPrompt = (prompt: string) => {
    setAiPrompt(prompt);
  };

  return (
    <section id="hero" className="bg-cream pt-12 pb-20 md:py-24 overflow-hidden border-b border-border-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <div className="inline-flex items-center gap-2 bg-sand text-olive px-3 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase border border-border-gray/50 self-start">
              <Sparkles className="w-3.5 h-3.5 text-terracotta" /> Built for Independent 1-on-1 ESL Tutors
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold leading-[1.1] tracking-tight text-charcoal font-display">
                Stop building lessons. <br />
                <span className="text-olive">Start teaching them.</span>
              </h1>
              <p className="text-lg sm:text-xl text-taupe leading-relaxed font-sans font-medium max-w-xl">
                The complete ESL teaching system for online tutors. 600 curriculum lessons, live slide presentation tools, and automated session summaries — in one tab.
              </p>
            </div>

            {/* Core USP quick list */}
            <div className="space-y-3">
              {[
                "600 ready-to-use digital lessons (CEFR Pre-A1 to C2)",
                "Built-in classroom viewer & screen-sharing companion",
                "Instant AI homework & tailored teaching assistants"
              ].map((point, index) => (
                <div key={index} className="flex items-center gap-3 text-sm text-charcoal font-medium">
                  <span className="w-5 h-5 rounded-full bg-olive/10 flex items-center justify-center text-olive">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  {point}
                </div>
              ))}
            </div>

            {/* CTA block */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#pricing"
                className="bg-terracotta text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-terracotta-dark transition-all duration-300 text-center shadow-md shadow-terracotta/25 flex items-center justify-center gap-2 group"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#demo"
                className="bg-white border-2 border-border-gray text-[#333333] px-6 py-4 rounded-xl text-lg font-bold hover:bg-sand/30 hover:border-taupe transition-all duration-300 text-center flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-charcoal text-charcoal" /> See Walkthrough
              </a>
            </div>

            <p className="text-xs font-semibold text-taupe tracking-wider uppercase">
              ✨ No Credit Card Required • Instant Signup • Cancel Anytime
            </p>
          </div>

          {/* Right Column: Dynamic Interactive Classroom App Simulation */}
          <div className="lg:col-span-7 relative w-full">
            {/* Background design accents */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-sand rounded-full blur-3xl opacity-60 pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-terracotta/5 rounded-full blur-3xl opacity-40 pointer-events-none" />

            {/* Classroom Frame */}
            <div className="relative bg-white rounded-2xl border border-border-gray shadow-2xl overflow-hidden font-sans">
              
              {/* Browser Window Chrome */}
              <div className="bg-sand/60 px-4 py-3 border-b border-border-gray flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="ml-4 font-mono text-[10px] text-taupe bg-white/80 px-4 py-1 rounded-md border border-border-gray select-none">
                    thetutorresource.teacherstogetherenglish.com/classroom
                  </span>
                </div>
                {/* Visual indicator for interactive */}
                <div className="bg-olive text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase select-none tracking-widest animate-pulse">
                  Live Interactive Simulation
                </div>
              </div>

              {/* Classroom Interior Area */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[460px]">
                
                {/* Simulated Digital Presentation Viewport (Left/Center) */}
                <div className="md:col-span-8 bg-[#FAF9F5] p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-border-gray">
                  
                  {/* Slider Header */}
                  <div className="flex items-center justify-between border-b border-border-gray pb-3">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold tracking-widest text-[#FFF] bg-olive px-2 py-0.5 rounded-sm uppercase">
                          {slides[currentSlide].badge}
                        </span>
                        <span className="text-xs font-mono text-taupe">Slide {currentSlide + 1} of {slides.length}</span>
                      </div>
                      <h3 className="text-sm font-bold text-charcoal mt-1 leading-tight font-display">
                        {slides[currentSlide].title}
                      </h3>
                    </div>
                  </div>

                  {/* Slider Body */}
                  <div className="my-6 space-y-4 flex-grow flex flex-col justify-center">
                    <p className="text-xs font-bold text-taupe uppercase tracking-wider italic">
                      — {slides[currentSlide].concept}
                    </p>
                    
                    <div className="space-y-2.5">
                      {slides[currentSlide].elements.map((el, i) => {
                        if (el.type === 'rule') {
                          return (
                            <div key={i} className="text-xs font-semibold text-olive bg-olive/5 border-l-2 border-olive p-2 rounded-r">
                              {el.text}
                            </div>
                          );
                        }
                        if (el.type === 'example') {
                          return (
                            <div key={i} className="text-xs text-charcoal italic bg-white p-2 rounded border border-border-gray/40 pl-4">
                              "{el.text}"
                            </div>
                          );
                        }
                        if (el.type === 'exercise') {
                          return (
                            <div key={i} className="text-xs font-bold text-charcoal bg-sand/30 p-3 rounded border border-border-gray">
                              {el.text}
                            </div>
                          );
                        }
                        if (el.type === 'options') {
                          return (
                            <div key={i} className="grid grid-cols-2 gap-2 mt-1">
                              {(el.text as string[]).map((option, oIdx) => (
                                <button
                                  key={oIdx}
                                  onClick={() => alert(`Nice selection! Inside the live product, student clicking "${option}" logs response automatically.`)}
                                  className={`text-[10px] font-bold py-1.5 px-2 rounded border text-left transition-colors ${oIdx === 0 ? 'border-terracotta bg-terracotta/5 text-terracotta' : 'border-border-gray hover:bg-sand'}`}
                                >
                                  {oIdx === 0 ? '✔' : '•'} {option}
                                </button>
                              ))}
                            </div>
                          );
                        }
                        return (
                          <div key={i} className="text-xs text-charcoal">
                            {el.text}
                          </div>
                        );
                      })}
                    </div>

                    {/* Quick classroom action hint */}
                    <div className="bg-sand/40 border-t border-border-gray/50 p-2 rounded text-[10px] text-taupe italic mt-2">
                      <strong className="text-charcoal font-semibold">Tutor Tip:</strong> {slides[currentSlide].interactivePrompt}
                    </div>
                  </div>

                  {/* Slide controls */}
                  <div className="flex items-center justify-between pt-3 border-t border-border-gray">
                    <button
                      onClick={handlePrevSlide}
                      className="p-1 rounded-full border border-border-gray hover:bg-sand/50 transition-colors"
                      title="Previous Slide"
                    >
                      <ChevronLeft className="w-4 h-4 text-charcoal" />
                    </button>
                    <div className="flex items-center gap-1.5">
                      {slides.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentSlide(idx)}
                          className={`w-2 h-2 rounded-full transition-all ${currentSlide === idx ? 'bg-terracotta w-5' : 'bg-border-gray'}`}
                        />
                      ))}
                    </div>
                    <button
                      onClick={handleNextSlide}
                      className="p-1 rounded-full border border-border-gray hover:bg-sand/50 transition-colors"
                      title="Next Slide"
                    >
                      <ChevronRight className="w-4 h-4 text-charcoal" />
                    </button>
                  </div>

                </div>

                {/* Right Sidebar: Dynamic Teacher Companion Panel (Homework / AI / Notes) */}
                <div className="md:col-span-4 bg-[#F2F1EC] p-4 flex flex-col justify-between">
                  
                  {/* Notes / Context Unit */}
                  <div>
                    <h4 className="text-[10px] font-bold tracking-widest uppercase text-taupe mb-2 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-olive" /> Teacher Lesson Log
                    </h4>
                    <textarea
                      value={teacherNotes}
                      onChange={(e) => setTeacherNotes(e.target.value)}
                      rows={3}
                      className="w-full text-[10px] p-2 bg-white rounded border border-border-gray/70 focus:outline-none focus:ring-1 focus:ring-terracotta focus:border-terracotta resize-none leading-normal font-medium text-charcoal"
                      placeholder="Add temporary lesson reminders here..."
                    />
                  </div>

                  {/* Real-time AI Generator Sandbox */}
                  <div className="mt-4 pt-4 border-t border-border-gray/60">
                    <h4 className="text-[10px] font-bold tracking-widest uppercase text-taupe mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-terracotta" /> Copilot AI Tools
                    </h4>
                    <p className="text-[9px] text-taupe leading-tight mb-2">
                      Need custom content? Let's formulate targeted drills or homework.
                    </p>

                    <form onSubmit={handleGenerateAi} className="space-y-1.5">
                      <input
                        type="text"
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="e.g. create speculation homework"
                        className="w-full text-[10px] leading-tight px-2 py-1.5 bg-white rounded border border-border-gray/70 focus:outline-none focus:ring-1 focus:ring-terracotta text-charcoal"
                      />
                      
                      {/* Suggest prompt helper buttons */}
                      <div className="flex flex-wrap gap-1">
                        <button
                          type="button"
                          onClick={() => handlePredefinedPrompt('Generate speculative roleplay homework')}
                          className="text-[8px] bg-sand/80 px-1.5 py-0.5 rounded text-charcoal hover:bg-sand border border-border-gray/40 font-mono"
                        >
                          + HW Story
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePredefinedPrompt('Pronunciation drill for weak forms')}
                          className="text-[8px] bg-sand/80 px-1.5 py-0.5 rounded text-charcoal hover:bg-sand border border-border-gray/40 font-mono"
                        >
                          + Pronunciation
                        </button>
                      </div>

                      <button
                        type="submit"
                        disabled={isGenerating}
                        className="w-full bg-olive hover:bg-olive-dark text-white font-semibold py-1.5 rounded text-[10px] flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
                      >
                        {isGenerating ? (
                          <span className="inline-block w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Sparkles className="w-3 h-3 text-white" /> Create Instantly
                          </>
                        )}
                      </button>
                    </form>

                    {/* AI Output Window */}
                    {aiOutput && (
                      <div className="mt-2 bg-white rounded p-2 border border-border-gray text-[9px] text-charcoal font-medium animate-fadeIn max-h-[140px] overflow-y-auto leading-relaxed">
                        <span className="col-span-1 block font-bold text-terracotta mb-0.5">Tutor Copilot Response:</span>
                        <div className="whitespace-pre-line text-[#444]">{aiOutput}</div>
                      </div>
                    )}
                  </div>

                  {/* Student profile indicator */}
                  <div className="mt-4 pt-3 border-t border-border-gray/60 flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center font-bold text-xs">
                      S
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-charcoal leading-none">Sarah (B2 Intermediate)</p>
                      <p className="text-[8px] text-taupe leading-tight mt-0.5">Course Segment: Unit 4 Modals</p>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
