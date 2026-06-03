/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import Logo from './Logo';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'The Pain', href: '#pain' },
    { label: 'The Promise', href: '#promise' },
    { label: 'Platform Demo', href: '#demo' },
    { label: 'What\'s Included', href: '#included' },
    { label: 'Founder Story', href: '#story' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-border-gray shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group transition-transform hover:scale-[1.02]">
            <Logo />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#333333]/85 hover:text-terracotta transition-colors font-sans duration-250 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-terracotta hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#pricing"
              className="bg-terracotta text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-terracotta-dark transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2"
            >
              Start Free <ArrowRight className="w-4 h-4 animate-pulse" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-taupe hover:text-olive hover:bg-sand transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-cream border-b border-border-gray py-4 px-6 space-y-3 shadow-inner">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block text-base font-semibold text-charcoal hover:text-terracotta hover:bg-sand/40 px-3 py-2 rounded-lg transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-border-gray">
            <a
              href="#pricing"
              onClick={() => setIsOpen(false)}
              className="block text-center w-full bg-terracotta text-white px-5 py-3 rounded-xl text-base font-bold hover:bg-terracotta-dark transition-colors"
            >
              Start Free &rarr;
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
