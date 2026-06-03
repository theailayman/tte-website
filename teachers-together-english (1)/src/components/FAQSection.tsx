/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChevronDown, HelpCircle, Mail, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Do I need a credit card to start?",
      answer: "No. You can start your 30-day trial without entering a credit card or payment details of any kind. You'll get immediate sandbox access to try Lesson Catalog views, slides, and tracking metrics. If you decide the platform fits how you teach, you can upgrade from your account settings at any point."
    },
    {
      question: "What happens after my 30-day free trial ends?",
      answer: "When your trial concludes, your account will enter a deactivated read-only mode so you don't lose any of your logging data. You will be prompted to select one of our premium plans to reactivate active lesson sharing and pupil logs. We will never surprise bill you or lock you in."
    },
    {
      question: "Can I cancel my subscripton anytime?",
      answer: "Yes, you can cancel your subscription with a single click from your billing page at any time. There are no locking contracts, no tedious exit phone calls or awkward surveys. Your active account features will remain fully unlocked until the end of your prepaid billing term, after which billing ceases."
    },
    {
      question: "What happens if I downgrade to the Free tier?",
      answer: "You never lose your data! Your student list, lesson history, and past feedback are always yours to keep. You will simply lose access to premium lessons and the ability to add new students beyond the free cap (3 students)."
    },
    {
      question: "What are Tutor Tools+?",
      answer: "A suite of smart tools that work with any curriculum, not just ours. Features include a standalone feedback page, DTA Chat Assistant, and a Homework Generator."
    },
    {
      question: "How does the Student Cap work?",
      answer: "The cap applies to the number of active students you are tracking in the system. If you grow, upgrading is seamless."
    },
    {
      question: "Do you have lessons for specific age ranges or CEFR levels?",
      answer: "Yes. Our 600-lesson curriculum covers Kids (Pre-A1 to A2), Teens (A2 to B2), and Adults (B1 to C2). The topics correspond to real CEFR outcomes and grammar standards and are categorized into themed units of 10 lessons each. Whether you teach absolute-beginner 7-year-olds or corporate managers, we have materials built specifically for them."
    },
    {
      question: "What if my student is already using a different curriculum?",
      answer: "No problem. While our native classroom viewer playing the TTE curriculum offers the tightest interactive experience, you can still use the CRM tracker, log progress reports, and generate custom worksheets or homework tasks with the AI tools even if you show secondary textbooks or Google Slides on screen!"
    },
    {
      question: "Can I download lessons to teach offline?",
      answer: "No, the structured material slides play directly through our modern in-app web classroom viewer to guarantee formatting, audio files, and script triggers work on any screenshared browser. You will, however, be able to download and print individual homework worksheets, grammar exercises, and student logs as clean, portable PDF documents."
    },
    {
      question: "What is your refund policy?",
      answer: "We offer an absolute zero-hassle, 14-day full refund policy on all first-time purchases. If you upgrade from your free trial, start teaching, and then decide within two weeks that the platform isn't the right fit, simply email David directly and we will refund your transaction in full. No complicated forms or questions asked."
    },
    {
      question: "Do I own the data I create inside The Tutor Resource?",
      answer: "Absolutely. You maintain 100% intellectual and database ownership of all student logging, personal teaching remarks, and administrative records. We believe in high-trust data safety: you can export all client listings, attendance matrices, and progress files as standard CSV sheets in one click from your admin console."
    },
    {
      question: "How is this different from other ESL marketplaces or competitor platforms?",
      answer: "The Tutor Resource is explicitly designed for independent 1-on-1 online instructors. Major platforms focus on massive group operations and extract 15-30% of your hourly wage as commissions. The Tutor Resource does not take commissions; we provide a high-performance workspace tool for a low, predictable flat subscription. We combine lesson slide decks, tracking logs, and AI extensions into one single seamless tab instead of forcing you to bridge Zoom, Google Drive, WhatsApp, and spreadsheets."
    },
    {
      question: "Who built this and who runs the business?",
      answer: "The Tutor Resource was conceptualized, built, and is run by David, an active ESL teacher of 18 years. He leads local development with a small, trusted team of curriculum architects and experienced engineering friends. We are independent, self-funded, and fully customer-first. We do not answer to corporate boards or venture capital groups."
    },
    {
      question: "Do you offer team or school accounts for academies?",
      answer: "Yes! Our Academy Tier ($79/mo) supports up to 5 individual tutor profile seats. It allows small school owners to distribute curriculum, share client profiles internally, manage shared logs, and track collective lesson statistics. If you run a larger school with more than 5 teachers, contact support for a tailored bulk quote."
    },
    {
      question: "Is there a native mobile app for iOS or Android?",
      answer: "No, The Tutor Resource operates as an optimized, responsive modern web application. Tutors and students do not need to download bloated app files. You and your students can launch and guide classrooms directly inside standard mobile Safari or Chrome browsers. Tutors, however, will find desktop and tablet layouts most comfortable for hosting active Zoom screenshares."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-cream pt-16 pb-20 border-b border-border-gray">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-bold tracking-widest text-olive uppercase block font-display">
            Transparent Answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-charcoal tracking-tight font-display">
            Have questions? We have answers.
          </h2>
          <p className="text-sm text-taupe leading-relaxed font-sans font-medium">
            Read through the raw, direct answers to questions that independent tutors frequently ask when assessing our complete ESL classroom system.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-border-gray shadow-sm overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full text-left p-5 flex justify-between items-center gap-4 hover:bg-sand/20 transition-colors cursor-pointer"
                  title="Toggle question answer view"
                >
                  <span className="font-bold text-sm sm:text-base text-charcoal tracking-tight font-display flex items-center gap-2.5">
                    <span className="text-terracotta">?</span> {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-taupe shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-olive' : ''}`}
                  />
                </button>

                {/* Answer Box */}
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-taupe font-medium leading-relaxed bg-[#FAF9F5] border-t border-border-gray/50 animate-fadeIn">
                    <p className="whitespace-pre-line text-charcoal/80">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Help Outlets Sidebar Quickcard */}
        <div className="mt-12 p-6 bg-sand border border-border-gray rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-olive/10 text-olive flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-charcoal">Still have questions before trying?</p>
              <p className="text-xs text-taupe font-medium leading-normal mt-0.5">Contact David or his tutoring support crew directly. We get back to everyone within 2 hours.</p>
            </div>
          </div>
          <a
            href="mailto:support@teacherstogetherenglish.com"
            className="bg-white hover:bg-cream border border-border-gray text-charcoal font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-colors cursor-pointer shadow-sm shrink-0"
          >
            <Mail className="w-4 h-4 text-terracotta" /> support@teacherstogetherenglish.com
          </a>
        </div>

      </div>
    </section>
  );
}
