/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HelpCircle, Mail, Facebook, Twitter, ShieldAlert, ArrowUp } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-cream border-t border-border-gray py-12 font-sans text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Upper Split Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-8 border-b border-border-gray/70">
          
          <div className="space-y-3 max-w-sm">
            {/* Logo */}
            <Logo />
            <p className="text-[#333333]/90 font-medium leading-normal mt-2">
              A high-performance workspace engineered for independent professional online tutors. Delivered with a pre-indexed 600-lesson interactive curriculum.
            </p>
          </div>

          {/* Quick legal support links */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 font-bold text-taupe uppercase tracking-widest text-[10px]">
            <a
              href="#"
              onClick={() => alert("Refund Policy: 14-day direct transaction guarantee on any premium upgrade. Just email david@teacherstogetherenglish.com.")}
              className="hover:text-terracotta transition-colors"
            >
              Refund Guarantee
            </a>
            <a
              href="#"
              onClick={() => alert("Privacy Guard: We store 100% of your student logging and personal logs with enterprise security. Your client database is never leased, sold, or telemetry tracked.")}
              className="hover:text-terracotta transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              onClick={() => alert("Terms of Service: Predictable flat monthly subscription. Clean, honest terms with single-click manual deactivations from account panels.")}
              className="hover:text-terracotta transition-colors"
            >
              Subscription Terms
            </a>
            <a
              href="mailto:support@teacherstogetherenglish.com"
              className="hover:text-terracotta transition-colors"
            >
              Tutor Help Desk
            </a>
          </div>

        </div>

        {/* Lower copyright area */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 font-medium text-taupe text-[11px]">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-sand border border-border-gray/80 rounded-full flex items-center justify-center text-olive font-extrabold uppercase text-[10px] select-none">
              TTE
            </div>
            <div>
              <p className="text-[#333333]">&copy; {new Date().getFullYear()} Teachers Together English (TTE).</p>
              <p className="text-[10px] leading-tight text-taupe/80 mt-0.5">The Tutor Resource, worksheets, and lesson slide compilations protect active teacher assets.</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-taupe uppercase tracking-wider text-[10px]">Made with passion by David and ESL Architects</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-sand border border-border-gray/80 text-olive hover:text-terracotta hover:bg-cream transition-all flex items-center justify-center shadow-sm cursor-pointer"
              title="Scroll to main top header"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
