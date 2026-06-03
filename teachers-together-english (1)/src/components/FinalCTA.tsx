/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Sparkles, LogIn } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section id="final-cta" className="bg-olive text-white pt-20 pb-24 border-b border-olive-dark relative overflow-hidden">
      
      {/* Decorative background vectors */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-terracotta/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-64 h-64 bg-sand/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8 font-sans">
        
        {/* Core Value Sparkle */}
        <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase border border-white/10 mx-auto select-none">
          <Sparkles className="w-4 h-4 text-terracotta" /> Start Your Weekend Freedom Journey Today
        </div>

        {/* Re-iterate Primary Headline */}
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15] font-display">
            Stop building lessons. <br />
            <span className="text-sand">Start teaching them.</span>
          </h2>
          <p className="text-base sm:text-lg text-stone-200 font-medium max-w-xl mx-auto leading-relaxed">
            Join the collective of independent online ESL tutors who claimed back 5 hours every single week. Deliver premium CEFR instruction instantly from one tab.
          </p>
        </div>

        {/* Large Terracotta Primary Conversion CTA Button */}
        <div className="flex flex-col items-center space-y-4">
          <button
            onClick={() => alert("Starting free 30-day trial onboarding! Welcoming you to the TTE family...")}
            className="bg-terracotta hover:bg-terracotta-dark text-white text-lg font-bold px-10 py-4.5 rounded-2xl shadow-xl shadow-black/15 flex items-center gap-3 transition-transform hover:-translate-y-0.5 cursor-pointer max-w-xs justify-center w-full"
          >
            Start Free Now <ArrowRight className="w-5 h-5 animate-pulse" />
          </button>
          <span className="text-xs text-stone-300 font-semibold tracking-wide block">
            No long-running commitments • No Credit Card Required • Instant Playback Catalog
          </span>
        </div>

        {/* Contact direct link for hesitant visitors */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-semibold">
          <span className="text-stone-300">Have specific requirements?</span>
          <a
            href="mailto:david@teacherstogetherenglish.com"
            className="text-white hover:text-sand hover:underline flex items-center gap-1 cursor-pointer"
          >
            Email David directly &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}
