/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flame, Clock, HeartCrack, Share2, HelpCircle } from 'lucide-react';

export default function PainSection() {
  const pains = [
    {
      icon: <Clock className="w-6 h-6 text-terracotta" />,
      title: "Burning Sunday Prep Nights",
      description: "Spending hours cobbling together lesson slides, vocabulary sheets, and reading articles from 5 completely different websites is exhausting."
    },
    {
      icon: <Flame className="w-6 h-6 text-terracotta" />,
      title: "Losing Student Progress Track",
      description: "Where is the student in the curriculum? Which Grammar unit did they do last Thursday? Sifting through messy Excel logs is chaotic."
    },
    {
      icon: <HeartCrack className="w-6 h-6 text-terracotta" />,
      title: "Re-inventing warm-ups",
      description: "Having to fabricate new speaking prompts or gamified vocabulary exercises for B1 teenagers every single week burns you out."
    },
    {
      icon: <Share2 className="w-6 h-6 text-terracotta" />,
      title: "Screenshot Homework Delivery",
      description: "Cropping PDFs and sending screenshots to parents in WhatsApp is hard to track and makes you look like a hobbyist, not a professional educator."
    }
  ];

  return (
    <section id="pain" className="bg-sand pt-16 pb-20 border-b border-border-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-terracotta uppercase block font-display">
            The ESL Tutor's Reality
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight font-display">
            Does this sound like your typical Sunday?
          </h2>
          <p className="text-sm sm:text-base text-taupe leading-relaxed font-sans font-medium">
            Most online English tutors spend 30-40% of their business hours performing administrative preparation work without being paid.
          </p>
        </div>

        {/* Pain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {pains.map((pain, index) => (
            <div
              key={index}
              className="bg-cream group hover:bg-white p-6 rounded-2xl border border-border-gray/70 hover:border-terracotta/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-terracotta/5 text-terracotta flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                  {pain.icon}
                </div>
                <h3 className="text-base font-extrabold text-charcoal font-display tracking-tight mb-2">
                  {pain.title}
                </h3>
                <p className="text-xs sm:text-sm text-taupe font-sans font-medium leading-relaxed">
                  {pain.description}
                </p>
              </div>
              <div className="mt-6 border-t border-border-gray/30 pt-3 text-[10px] uppercase font-mono tracking-wider text-terracotta">
                We've been there →
              </div>
            </div>
          ))}
        </div>

        {/* Empathetic Bottom Quote */}
        <div className="bg-cream p-6 mt-10 rounded-2xl border border-border-gray/70 text-center max-w-3xl mx-auto shadow-inner">
          <p className="text-sm font-semibold italic text-[#333333] leading-relaxed">
            "I used to spend 5 hours every weekend designing slides for my B1 and A2 kids, then sifting WhatsApp threads for homework. I felt like a lesson administrator instead of a skilled linguistic teacher."
          </p>
          <span className="block mt-2.5 text-[10px] font-bold text-taupe uppercase tracking-widest">— Lisa M., Independent Tutor teaching 18 sessions/wk</span>
        </div>

      </div>
    </section>
  );
}
