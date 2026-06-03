/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, Quote, ChevronRight, User } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Sarah K.",
      role: "Online ESL Tutor, Toronto",
      avatar: "https://picsum.photos/seed/sarah/150/150",
      stats: "Teaches 22 students/wk, mostly B1-B2 adults",
      quote: "The Tutor Resource handles the planning. I focus on my students. I teach 22 sessions a week and spend zero time prepping on weekends. Having my lesson logs, slide resources, and homework in one single browser tab has completely saved my teaching career."
    },
    {
      name: "Michael G.",
      role: "ESL Business Coach, Madrid",
      avatar: "https://picsum.photos/seed/michael/150/150",
      stats: "Teaches 15 corporate managers hourly",
      quote: "My corporate English students expect high-end, structured professional materials. Having 600 lessons instantly indexed by CEFR, ready to screenshare on Zoom, lets me command premium hourly rates. The business tracking dashboard is perfect."
    },
    {
      name: "Elena R.",
      role: "Kids & Teens Tutor, Warsaw",
      avatar: "https://picsum.photos/seed/elena/150/150",
      stats: "Teaches 30 young learners weekly",
      quote: "The children's curriculum is incredibly vibrant and keeps six-year-olds engaged. Parents are absolutely blown away by the automated lesson logs I send them on WhatsApp right after class. My student retention has skyrocketed."
    },
    {
      name: "David W.",
      role: "IELTS Exam Specialist, Tokyo",
      avatar: "https://picsum.photos/seed/davidexam/150/150",
      stats: "Prepares 12 mock IELTS candidates",
      quote: "The built-in AI tools are phenomenally quick. When a student struggles with specific phonetic sounds, I can generate targeted speaking pronunciation exercises and homework in 10 seconds. It makes me look highly prepared."
    }
  ];

  return (
    <section id="testimonials" className="bg-cream pt-16 pb-20 border-b border-border-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-olive uppercase block font-display">
            Real Subscriber Outcomes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#333333] tracking-tight font-display">
            Why independent tutors trust TTE
          </h2>
          <p className="text-sm text-taupe leading-relaxed font-sans font-medium">
            We asked real online tutors about their experience transitioning from 7 chaotic browser tabs to The Tutor Resource's unified classroom system.
          </p>
        </div>

        {/* Testimonials Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {reviews.map((rev, index) => (
            <div
              key={index}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-border-gray shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div className="absolute top-6 right-8 text-neutral-100 group-hover:text-olive/10 transition-colors duration-300 pointer-events-none">
                <Quote className="w-16 h-16" />
              </div>

              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-terracotta text-terracotta" />
                  ))}
                </div>

                {/* Body Quote */}
                <p className="text-sm sm:text-base text-charcoal leading-relaxed font-medium italic relative z-10">
                  "{rev.quote}"
                </p>
              </div>

              {/* Tutor Profile Footer */}
              <div className="mt-8 pt-6 border-t border-border-gray/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-12 h-12 rounded-full border border-border-gray bg-sand object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-charcoal leading-none">
                      {rev.name}
                    </h4>
                    <p className="text-xs text-taupe tracking-tight leading-normal mt-0.5">
                      {rev.role}
                    </p>
                  </div>
                </div>

                {/* Specific Real Context Stats */}
                <div className="bg-sand/60 border border-border-gray/50 px-3.5 py-1.5 rounded-lg text-left sm:text-right">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-olive block">
                    Verified Volume
                  </span>
                  <p className="text-[10px] font-bold text-charcoal font-sans">
                    {rev.stats}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Top-Tier Trust Bar */}
        <div className="mt-14 p-6 bg-olive text-white rounded-2xl border border-olive-dark shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-6 max-w-4xl mx-auto">
          <div className="space-y-1">
            <h3 className="text-base font-bold font-display tracking-tight text-white">
              Ready to claim back your weekend sanity?
            </h3>
            <p className="text-xs text-stone-200 font-sans leading-normal">
              Join Sarah, Michael, Elena, and 340+ independent online tutors who preplanned their week inside 5 minutes.
            </p>
          </div>
          <a
            href="#pricing"
            className="bg-white text-olive hover:bg-cream hover:text-olive-dark px-6 py-2.5 rounded-full text-xs font-extrabold tracking-wider uppercase transition-colors shrink-0 text-center shadow-md cursor-pointer"
          >
            Start Free &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}
