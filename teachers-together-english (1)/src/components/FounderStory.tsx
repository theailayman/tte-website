/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, UserCheck, ShieldCheck, Mail, Heart } from 'lucide-react';

export default function FounderStory() {
  const milestones = [
    { year: "2000", label: "Sales Training Instructor", meta: "Discovered passion for learning psychology" },
    { year: "2006", label: "CTU University Professor", meta: "Taught undergraduate courses for two years" },
    { year: "2012", label: "Real Estate Education", meta: "Operated coursework during stay-at-home dad years" },
    { year: "2018", label: "Online ESL Specialist", meta: "Logged 12,000+ custom 1-on-1 tutoring sessions" },
    { year: "2021", label: "The 600-Lesson Curriculum", meta: "Authored premium ESL coursework after China's policy reform" },
    { year: "2023", label: "The Tutor Resource Engineering", meta: "Rebuilt into a complete consolidated software tool" }
  ];

  return (
    <section id="story" className="bg-cream pt-16 pb-20 border-b border-border-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-olive uppercase block font-display">
            The Educator Behind the Platform
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#333333] tracking-tight font-display">
            Authentic, Educator-Built ESL System
          </h2>
          <p className="text-sm text-taupe leading-relaxed font-sans font-medium">
            The Tutor Resource wasn't built by hands-off software venture capitalists. It was built by David, an educator of 18 years, who got tired of running a business across 7 tabs.
          </p>
        </div>

        {/* Content Split: Story Text & Timeline Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-center">
          
          {/* Story Narrative in David's Voice (Left Column) */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="flex items-center gap-4">
              {/* Custom Vector Portrait of David representing his actual submitted headshot */}
              <div className="w-16 h-16 rounded-full bg-lavender flex items-center justify-center shadow-lg border-2 border-indigo shrink-0 overflow-hidden relative">
                <svg
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full select-none"
                >
                  {/* Background Circle */}
                  <circle cx="50" cy="50" r="50" fill="#E0E7FF" />
                  
                  {/* Shoulders (Dark Suit jacket) */}
                  <path d="M12 90 C 22 75, 78 75, 88 90 Z" fill="#1E1B4B" />
                  
                  {/* Shirt collar (White) & Teal Tie */}
                  <path d="M42 75 L 50 82 L 58 75 Z" fill="#FFFFFF" />
                  <path d="M47 80 L 53 80 L 55 98 L 45 98 Z" fill="#2DD4BF" />
                  
                  {/* Neck and Head (Warm fair skin tone) */}
                  <rect x="42" y="60" width="16" height="15" rx="4" fill="#FDBA74" />
                  <circle cx="50" cy="45" r="22" fill="#FDBA74" />
                  
                  {/* Hair (Short neat sandy blonde/brown) */}
                  <path d="M28 42 C 28 20, 72 20, 72 42 C 68 32, 32 32, 28 42 Z" fill="#78350F" />
                  <path d="M30 40 C 34 26, 66 26, 70 40 Z" fill="#B45309" />
                  
                  {/* Reddish-brown goatee beard */}
                  <path d="M38 52 C 38 68, 62 68, 62 52 C 58 64, 42 64, 38 52 Z" fill="#B45309" />
                  <path d="M46 58 C 48 64, 52 64, 54 58 Z" fill="#92400E" />
                  <path d="M45 51 C 48 53, 52 53, 55 51 Z" stroke="#92400E" strokeWidth="2.5" />
                  
                  {/* Spectacles/Glasses (Black rectangular frames) */}
                  <rect x="33" y="38" width="14" height="10" rx="2" stroke="#1F2937" strokeWidth="2.5" />
                  <rect x="53" y="38" width="14" height="10" rx="2" stroke="#1F2937" strokeWidth="2.5" />
                  <line x1="47" y1="43" x2="53" y2="43" stroke="#1F2937" strokeWidth="2.5" />
                  <line x1="30" y1="41" x2="33" y2="41" stroke="#1F2937" strokeWidth="1.5" />
                  <line x1="67" y1="41" x2="70" y2="41" stroke="#1F2937" strokeWidth="1.5" />
                  
                  {/* Warm Eyes (Friendly squint behind lenses) */}
                  <circle cx="40" cy="43" r="1.5" fill="#111827" />
                  <circle cx="60" cy="43" r="1.5" fill="#111827" />
                  
                  {/* Smiling Mouth */}
                  <path d="M44 51 Q 50 56 56 51" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-charcoal font-display">David</h3>
                <p className="text-xs text-taupe uppercase font-semibold tracking-wider font-mono">Founder & Active ESL Instructor • 18 Years Experience</p>
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-charcoal leading-relaxed font-sans font-medium">
              <p>
                "Hi, I'm David. I've been an educator for 18 years — I started in sales training in 2000, taught at Colorado Technical University for two years, ran real estate education during my stay-at-home dad years, and moved into online ESL teaching in 2018."
              </p>
              <p>
                "In 2021, I started building my own ESL curriculum with a group of other teachers. The big platforms were collapsing after China's Double Reduction policy and we needed our own independent thing. Over the next five years, I worked with top curriculum architects to build out 600 lessons across six full CEFR levels."
              </p>
              <p>
                "Then in 2023, my business partner left and started a competing service using our work. I could have folded. Instead, I rebuilt the entire business as something much harder to copy: <strong>a complete teaching platform</strong>. The curriculum is here. The progress logging tools are here. The lesson metrics and AI generators are here. The system actually works the way teachers need it to. That's what The Tutor Resource is."
              </p>
            </div>

            {/* David's Core Pledge / Sign */}
            <div className="bg-sand/60 p-5 rounded-2xl border border-border-gray/70 space-y-3">
              <span className="text-[10px] font-bold text-terracotta uppercase tracking-wider font-mono flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-terracotta" /> David's Direct Pledge
              </span>
              <p className="text-xs italic text-charcoal font-medium leading-relaxed">
                "We don't sell marketing contracts or lock you into yearly corporate fees. I still teach 10 student lessons a week using this exact same system. It works. If it isn't giving you 4 hours back every weekend, just email me directly and we'll cancel your account."
              </p>
              <div className="flex items-center justify-between pt-1 text-[11px] font-bold text-olive">
                <span className="font-mono">📧 contact: david@teacherstogetherenglish.com</span>
                <span className="font-serif italic text-sm text-[#333333]">David</span>
              </div>
            </div>

          </div>

          {/* Timeline Visualizer (Right Column) */}
          <div className="lg:col-span-6 bg-[#FAF9F5] p-6 rounded-2xl border border-border-gray shadow-md relative overflow-hidden">
            
            <div className="absolute top-4 right-4 text-neutral-200 pointer-events-none">
              <UserCheck className="w-24 h-24" />
            </div>

            <h3 className="text-xs font-bold uppercase tracking-widest text-[#FFF] bg-olive px-3 py-1.5 rounded-full inline-block mb-6">
              Journey Milestones
            </h3>

            <div className="space-y-5 relative pl-4 border-l border-border-gray/80">
              {milestones.map((ms, index) => (
                <div key={index} className="relative group">
                  {/* Circle Pin */}
                  <span className="absolute -left-[21px] top-1.5 w-3 h-3 rounded-full bg-olive border-2 border-white group-hover:bg-terracotta transition-colors" />
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-terracotta bg-terracotta/5 px-2 py-0.5 rounded border border-terracotta/20">
                        {ms.year}
                      </span>
                      <span className="font-bold text-sm text-charcoal font-display">
                        {ms.label}
                      </span>
                    </div>
                    <p className="text-xs text-taupe leading-normal font-sans ml-1 text-taupe/90">
                      {ms.meta}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
