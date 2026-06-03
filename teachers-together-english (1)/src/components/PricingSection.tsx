/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Check, Download, AlertTriangle } from 'lucide-react';

type BillingPeriod = '30day' | 'monthly' | 'annual';

export default function PricingSection() {
  const [billing, setBilling] = useState<BillingPeriod>('monthly');

  // Realistic mock checkout URLs / workflows for a high-fidelity demonstration
  const handleCheckout = (planName: string, tier: string) => {
    let alertMessage = '';
    
    if (tier === 'free') {
      alertMessage = `🎉 Welcome to The Tutor Resource! Creating your Free account with a 3 student slot allowance...`;
    } else if (billing === '30day') {
      alertMessage = `💳 Initiating checkout: 30-Day One-Time Pass for "${planName}" at the selected rate. No auto-renewal, expiring in 30 days.`;
    } else if (billing === 'monthly') {
      alertMessage = `🔄 Initiating subscription checkout: ${planName} plan at the standard monthly subscription rate (cancel anytime instantly).`;
    } else if (billing === 'annual') {
      alertMessage = `🔥 Initiating annual billing: ${planName} plan yearly saver edition (Provides 12 months for the price of 10).`;
    }

    alert(alertMessage);
  };

  // Helper values to structure pricing table
  const getBillingLabel = () => {
    if (billing === '30day') return 'Standard 30-day Pass';
    if (billing === 'annual') return 'Annual Pass (Save 2 Months!)';
    return 'Standard Monthly Pass';
  };

  // Pricing Matrix Logic
  const getSingleLevelPrice = () => {
    switch (billing) {
      case '30day':
        return { amount: '$7', fraction: '.99', label: '/30-days', subtext: 'One-time payment' };
      case 'annual':
        return { amount: '$4', fraction: '.99', label: '/mo', subtext: 'Billed monthly (No annual plan)' };
      case 'monthly':
      default:
        return { amount: '$4', fraction: '.99', label: '/mo', subtext: 'Billed monthly' };
    }
  };

  const getPremiumPrice = () => {
    switch (billing) {
      case '30day':
        return { amount: '$17', fraction: '.99', label: '/30-days', subtext: 'One-time payment' };
      case 'annual':
        return { amount: '$129', fraction: '.00', label: '/yr', subtext: 'Billed annually ($10.75/mo)' };
      case 'monthly':
      default:
        return { amount: '$12', fraction: '.99', label: '/mo', subtext: 'Billed monthly' };
    }
  };

  const getUltimatePrice = () => {
    switch (billing) {
      case '30day':
        return { amount: 'N/A', fraction: '', label: '', subtext: 'Not available as a 30-day pass' };
      case 'annual':
        return { amount: '$179', fraction: '.00', label: '/yr', subtext: 'Billed annually ($14.91/mo)' };
      case 'monthly':
      default:
        return { amount: '$17', fraction: '.99', label: '/mo', subtext: 'Billed monthly' };
    }
  };

  const getToolsPrice = () => {
    switch (billing) {
      case '30day':
        return { amount: '$5', fraction: '.00', label: '/30-days', subtext: 'One-time payment added to plan' };
      case 'annual':
        return { amount: '$50', fraction: '.00', label: '/yr', subtext: 'Billed annually added to plan' };
      case 'monthly':
      default:
        return { amount: '$5', fraction: '.00', label: '/mo', subtext: 'Billed monthly added to plan' };
    }
  };

  const singlePrice = getSingleLevelPrice();
  const premiumPrice = getPremiumPrice();
  const ultimatePrice = getUltimatePrice();
  const toolsPrice = getToolsPrice();

  return (
    <section id="pricing" className="bg-[#FBFCFF] text-slate-800 font-sans antialiased selection:bg-teal selection:text-white py-16 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Grid Layout: Heading block vs Selection Toggle switch */}
        <div className="flex flex-col lg:flex-row justify-between items-start mb-16 gap-8">
          
          <div className="lg:w-5/12 text-left">
            <div className="inline-flex items-center gap-2 bg-[#E0E7FF] text-indigo text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest mb-6">
              <svg className="w-4 h-4 text-indigo" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Pricing Plans
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-indigo leading-tight mb-4 tracking-tight font-display">
              The Tutor Resource
            </h1>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-4 leading-normal">
              Everything around the lesson. Handled!
            </h2>
            <p className="text-base sm:text-lg text-slate-500 font-medium">
              Created by Teachers, for Teachers – Built on Experience. Choice of standard or modular commitment layouts.
            </p>
          </div>

          <div className="lg:w-7/12 flex flex-col lg:items-end mt-4 lg:mt-0 relative w-full">
            {/* Elegant "Save 2 Months!" Handwritten callout arrow */}
            <div className="absolute -top-10 right-2 md:right-10 text-teal-dark font-handwriting text-2xl transform rotate-3 z-10 select-none">
              Save 2 Months! ⤵
            </div>
            
            {/* Sliding Tab Switch container */}
            <div className="flex bg-white rounded-full border border-slate-200 p-1 shadow-sm w-full md:w-auto overflow-hidden relative z-20 self-stretch md:self-auto">
              <button 
                onClick={() => setBilling('30day')} 
                className={`flex-1 md:flex-none px-6 py-2.5 rounded-full text-xs font-bold transition-all uppercase tracking-wider cursor-pointer ${
                  billing === '30day' ? 'bg-indigo text-white shadow' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                30-Day Pass
              </button>
              <button 
                onClick={() => setBilling('monthly')} 
                className={`flex-1 md:flex-none px-6 py-2.5 rounded-full text-xs font-bold transition-all uppercase tracking-wider cursor-pointer ${
                  billing === 'monthly' ? 'bg-indigo text-white shadow' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Monthly
              </button>
              <button 
                onClick={() => setBilling('annual')} 
                className={`flex-1 md:flex-none px-6 py-2.5 rounded-full text-xs font-bold transition-all uppercase tracking-wider cursor-pointer ${
                  billing === 'annual' ? 'bg-indigo text-white shadow' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Annual
              </button>
            </div>
            
            <p className="text-xs font-semibold text-slate-500 mt-4 text-center lg:text-right transition-opacity duration-300">
              {billing === '30day' && '🎟️ One-time payment. Does not auto-renew.'}
              {billing === 'monthly' && '🔄 Standard, flexible monthly billing. Cancel anytime.'}
              {billing === 'annual' && '🌟 Get 12 months for the price of 10. Maximize your profits!'}
            </p>
          </div>
        </div>

        {/* The 4-Card Plan Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 items-stretch max-w-7xl mx-auto">
          
          {/* Card 1: Free */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col relative z-10 shadow-sm hover:shadow-md transition duration-300 text-center">
            <div className="mb-6">
              <div className="h-12 w-12 bg-[#EEF2FF] rounded-xl mx-auto flex items-center justify-center mb-4">
                <span className="text-indigo font-bold text-xl uppercase font-display">F</span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-800">Free Sandbox</h3>
              <p className="text-xs bg-slate-100 text-slate-600 py-1 px-3 rounded-full mt-2 inline-block font-bold">
                3 Student Cap
              </p>
            </div>
            
            <div className="mb-8">
              <span className="text-5xl font-extrabold text-indigo">$0</span>
              <span className="text-slate-400 font-medium block text-xs mt-1">/ forever</span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed font-semibold mb-6">
              Test drive our library viewer, download sample resources, and run placements with up to 3 trial active lesson slots.
            </p>

            <div className="mt-auto">
              <button 
                onClick={() => handleCheckout('Free Sandbox', 'free')}
                className="block text-center w-full py-3 px-4 rounded-xl font-bold text-indigo bg-[#EEF2FF] hover:bg-[#E0E7FF] transition-all cursor-pointer text-xs uppercase tracking-widest"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Card 2: Single Level */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col relative z-10 shadow-sm hover:shadow-md transition duration-300 text-center">
            <div className="mb-6">
              <div className="h-12 w-12 bg-[#EEF2FF] rounded-xl mx-auto flex items-center justify-center mb-4">
                <span className="text-indigo font-bold text-xl uppercase font-display">S</span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-800">Single Level</h3>
              <p className="text-xs bg-slate-100 text-slate-600 py-1 px-3 rounded-full mt-2 inline-block font-bold">
                25 Student Cap
              </p>
            </div>
            
            <div className="mb-8 h-20 flex flex-col justify-center">
              <div>
                <span className="text-5xl font-extrabold text-indigo transition-all">
                  {singlePrice.amount}
                  <span className="text-3xl leading-none">{singlePrice.fraction}</span>
                </span>
                <span className="text-slate-500 font-bold block text-xs mt-0.5">{singlePrice.label}</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wider">{singlePrice.subtext}</div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed font-semibold mb-6">
              Full active class dashboard. Choose any one CEFR lesson course level catalog (e.g., Kids pre-A1 or Teen A2 study) to teach up to 25 kids.
            </p>

            <div className="mt-auto">
              <button 
                onClick={() => handleCheckout('Single Level Level Pack', 'single')}
                className="block text-center w-full py-3 px-4 rounded-xl font-bold text-white bg-indigo hover:bg-[#3730A3] transition-all cursor-pointer text-xs uppercase tracking-widest shadow-sm"
              >
                Choose Level
              </button>
            </div>
          </div>

          {/* Card 3: Premium */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col relative z-10 shadow-sm hover:shadow-md transition duration-300 text-center">
            <div className="mb-6">
              <div className="h-12 w-12 bg-[#EEF2FF] rounded-xl mx-auto flex items-center justify-center mb-4">
                <span className="text-indigo font-bold text-xl uppercase font-display">P</span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-800">Premium Plan</h3>
              <p className="text-xs bg-slate-100 text-slate-600 py-1 px-3 rounded-full mt-2 inline-block font-bold">
                150 Student Cap
              </p>
            </div>
            
            <div className="mb-8 h-20 flex flex-col justify-center">
              <div>
                <span className="text-5xl font-extrabold text-indigo transition-all">
                  {premiumPrice.amount}
                  <span className="text-3xl leading-none">{premiumPrice.fraction}</span>
                </span>
                <span className="text-slate-500 font-bold block text-xs mt-0.5">{premiumPrice.label}</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wider">{premiumPrice.subtext}</div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed font-semibold mb-6">
              Access hundreds of multi-level CEFR course lessons across the global ecosystem catalog. Seamless interactive slide launches for 150 student profiles.
            </p>

            <div className="mt-auto">
              <button 
                onClick={() => handleCheckout('Premium Plan', 'premium')}
                className="block text-center w-full py-3 px-4 rounded-xl font-bold text-white bg-indigo hover:bg-[#3730A3] transition-all cursor-pointer text-xs uppercase tracking-widest shadow-sm"
              >
                Go Premium
              </button>
            </div>
          </div>

          {/* Card 4: Ultimate */}
          <div 
            id="card-ultimate" 
            className={`rounded-2xl border p-7 flex flex-col relative transition-all duration-300 ${
              billing === '30day' 
                ? 'bg-slate-150 border-slate-300 text-slate-400 opacity-40 grayscale pointer-events-none' 
                : 'bg-indigo border-indigo-700 text-white shadow-2xl transform md:-translate-y-2 z-20 hover:shadow-[0_20px_40px_rgba(67,56,186,0.25)]'
            }`}
          >
            {/* Top Recommended Value Badge */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-teal text-indigo-dark text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-md">
              Best Value
            </div>
            
            <div className="text-center mb-6 mt-2">
              <div className={`h-12 w-12 bg-white/10 rounded-xl mx-auto flex items-center justify-center mb-4 ${billing === '30day' ? 'text-slate-400 bg-slate-200' : 'text-white bg-white/10'}`}>
                <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" />
                </svg>
              </div>
              <h3 className="text-lg font-extrabold">Ultimate Plan</h3>
              <p className={`text-xs py-1 px-3 rounded-full mt-2 inline-block font-bold ${billing === '30day' ? 'bg-slate-200 text-slate-500' : 'bg-white/10 text-teal'}`}>
                500 Student Cap
              </p>
            </div>
            
            <div className="text-center mb-8 h-18 flex flex-col justify-center">
              {billing === '30day' ? (
                <div>
                  <span className="text-4xl font-extrabold block text-slate-400">N/A</span>
                  <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wider leading-tight">
                    Not available as a 30-day pass
                  </p>
                </div>
              ) : (
                <div>
                  <div>
                    <span className="text-5xl font-extrabold text-white transition-all">
                      {ultimatePrice.amount}
                      <span className="text-3xl leading-none">{ultimatePrice.fraction}</span>
                    </span>
                    <span className="text-indigo-200 font-bold block text-xs mt-0.5">{ultimatePrice.label}</span>
                  </div>
                  <div className="text-[10px] text-indigo-200 mt-2 font-bold uppercase tracking-wider">{ultimatePrice.subtext}</div>
                </div>
              )}
            </div>

            <p className="text-xs leading-relaxed font-semibold mb-6 text-center">
              The ultimate high-volume command center. Built-in AI generation tools, automated reporting translate routines, and massive capacity for up to 500 active children.
            </p>

            <div className="mt-auto">
              <button 
                onClick={() => handleCheckout('Ultimate Plan', 'ultimate')}
                disabled={billing === '30day'}
                className={`block text-center w-full py-3 px-4 rounded-xl font-extrabold text-xs uppercase tracking-widest transition-all ${
                  billing === '30day'
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed border border-dashed border-slate-300'
                    : 'bg-teal text-[#0c7468] hover:bg-teal-light cursor-pointer shadow-lg hover:scale-102 hover:shadow-[0_8px_20px_rgba(45,212,191,0.3)]'
                }`}
              >
                {billing === '30day' ? 'Not Available' : 'Get Ultimate'}
              </button>
            </div>
          </div>

        </div>

        {/* Optional Power-Up Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-indigo-50/70 to-indigo/5 rounded-2xl border-2 border-dashed border-indigo/20 p-8 flex flex-col md:flex-row items-center justify-between shadow-sm text-left">
            <div className="md:w-2/3 mb-6 md:mb-0 space-y-3">
              <div className="inline-flex items-center gap-2 text-indigo text-xs font-black px-3 py-1 bg-white rounded-full uppercase tracking-wider shadow-sm border border-indigo-100/50">
                Optional Power-Up
              </div>
              <h3 className="text-2xl font-extrabold text-[#333333] tracking-tight">
                Tutor Tools+
              </h3>
              <p className="text-sm font-semibold text-slate-600 leading-relaxed max-w-xl">
                Upgrade any base tier alignment with our advanced workspace tools. Perfect if you bring your own custom lesson curriculum into active zoom classrooms!
              </p>
              
              <ul className="flex flex-col sm:flex-row gap-x-6 gap-y-2 text-xs font-bold text-slate-700 pt-1">
                <li className="flex items-center gap-1.5 grayscale-0"><span className="text-teal-dark font-black">✓</span> Homework Generator (Base Quota)</li>
                <li className="flex items-center gap-1.5"><span className="text-teal-dark font-black">✓</span> Standalone Feedback Page</li>
                <li className="flex items-center gap-1.5"><span className="text-teal-dark font-black">✓</span> Digital Teaching Assistant</li>
              </ul>
            </div>
            
            <div className="md:w-1/3 text-center md:text-right flex flex-col items-center md:items-end shrink-0">
              <div className="mb-1">
                <span className="text-4xl font-extrabold text-indigo transition-all">
                  {toolsPrice.amount}
                  <span className="text-2xl leading-none">{toolsPrice.fraction}</span>
                </span>
                <span className="text-slate-600 font-bold text-xs block mt-0.5">{toolsPrice.label}</span>
              </div>
              
              <span className="text-[10px] font-bold text-slate-500 mb-4 tracking-wide uppercase leading-normal">
                {toolsPrice.subtext}
              </span>
              
              <button 
                onClick={() => handleCheckout('Tutor Tools+ Extension Pack', 'tools')}
                className="block text-center py-3.5 px-8 rounded-xl font-bold text-white bg-indigo hover:bg-[#3730A3] hover:shadow-lg transition-all text-xs uppercase tracking-widest whitespace-nowrap cursor-pointer shadow-sm"
              >
                Add Tutor Tools+
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
