/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, TrendingUp, Sparkles, Briefcase, CheckCircle2 } from 'lucide-react';

export default function PromiseSection() {
  const promises = [
    {
      icon: <BookOpen className="w-6 h-6 text-olive" />,
      title: "600 Ready-to-Teach CEFR Lessons",
      description: "From Pre-A1 kids to polished C2 business executives. Every lesson is meticulously structured for interactive 1-on-1 online delivery. No preparation, no PDF styling, just click play and guide your student."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-olive" />,
      title: "Automated Student Progress Metrics",
      description: "Log lesson outcomes with single-click structured progress scoring. Easily track grammatical fluency, vocabulary development, pronunciation hurdles, and output homework statuses over time, instantly visible to parents."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-olive" />,
      title: "Bespoke Material Creation with Built-in AI",
      description: "Instantly adjust reading exercises, formulate grammar drills, generate homework assignments, or assemble customized dialogues tailored to your individual students’ exact needs and personal hobbies."
    },
    {
      icon: <Briefcase className="w-6 h-6 text-olive" />,
      title: "A Complete ESL Business in One Tab",
      description: "Keep client levels, session feedback history, lesson scheduling stats, earnings dashboards, and personalized teaching aides in a single dashboard. Zero disjointed tools or software fragmentation."
    }
  ];

  return (
    <section id="promise" className="bg-cream pt-16 pb-20 border-b border-border-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-olive uppercase block font-display">
            The Tutor Resource Promise
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#333333] tracking-tight font-display">
            A frictionless teaching experience.<br />
            <span className="text-olive">Engineered for real learning outcomes.</span>
          </h2>
          <p className="text-sm sm:text-base text-taupe leading-relaxed font-sans font-medium">
            The Tutor Resource is designed around the raw human mechanics of online ESL instruction. We replace lesson assembly and data logging with high-yield teaching focus.
          </p>
        </div>

        {/* Promise Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {promises.map((promise, index) => (
            <div
              key={index}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-border-gray shadow-sm hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row items-start gap-5 group"
            >
              <div className="w-12 h-12 bg-olive/10 text-olive rounded-xl flex items-center justify-center shrink-0">
                {promise.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-charcoal font-display tracking-tight flex items-center gap-1.5">
                  {promise.title}
                </h3>
                <p className="text-xs sm:text-sm text-taupe leading-relaxed font-sans">
                  {promise.description}
                </p>
                <div className="flex items-center gap-2 pt-2 text-[11px] font-bold text-olive">
                  <CheckCircle2 className="w-4 h-4 text-terracotta" /> Guaranteed time-saver
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Repeater */}
        <div className="mt-14 text-center">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 bg-terracotta text-white px-8 py-3.5 rounded-full text-base font-bold hover:bg-terracotta-dark shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            Start Your Free 30-Day Trial &rarr;
          </a>
          <span className="block mt-2.5 text-[11px] font-bold text-taupe tracking-wide select-none">
            30 Days Full Access • No Credit Card • Cancel Anytime
          </span>
        </div>

      </div>
    </section>
  );
}
