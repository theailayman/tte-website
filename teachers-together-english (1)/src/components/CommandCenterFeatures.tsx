/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  CreditCard,
  Calendar,
  Gift,
  BookOpen,
  Monitor,
  Bot,
  Wand2,
  GraduationCap,
  TrendingUp,
  FileText,
  Globe,
  ChevronRight,
  Sparkles,
  ArrowRight,
  TrendingDown,
  User,
  Plus,
  Send,
  Download,
  Flame,
  CheckCircle,
  HelpCircle,
  Play
} from 'lucide-react';

// Define the core types for our features
interface FeatureItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  badge?: string;
}

interface FeatureTab {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  features: FeatureItem[];
}

export default function CommandCenterFeatures() {
  const [activeTab, setActiveTab] = useState<string>('admin');
  const [activeFeatureId, setActiveFeatureId] = useState<string>('revenue');

  // Input state for interactive AI simulator (DTA / Feedback helper / Generator)
  const [dtaInput, setDtaInput] = useState<string>('Explain present perfect with cookies 🍪');
  const [dtaResponse, setDtaResponse] = useState<string>(
    "🍪 **Perfect Cookie Analogy for Kids:**\n\n- *Present Perfect:* 'I have eaten three cookies.' (The cookies are gone, but you can see the crumbs on my face and my tummy is full *right now*!)\n\n- *Past Simple:* 'I ate three cookies yesterday.' (A simple historic action that happened in the past, completely finished)."
  );
  const [isDtaLoading, setIsDtaLoading] = useState(false);

  // Lesson Generator State
  const [generatorTopic, setGeneratorTopic] = useState<string>('Minecraft Worldbuilding');
  const [generatorCEFR, setGeneratorCEFR] = useState<string>('A2 (Elementary)');
  const [generatorResult, setGeneratorResult] = useState<any>(null);

  // Parent Note / AI feedback State
  const [casualNotes, setCasualNotes] = useState<string>(
    'Lucas read well today. Learned weather words but got confused with "windy" vs "wind". homework page 12'
  );
  const [aiFeedbackResult, setAiFeedbackResult] = useState<string>('');
  const [feedbackTranslated, setFeedbackTranslated] = useState<boolean>(false);

  // Simulated placement test target
  const [placementLanguage, setPlacementLanguage] = useState<string>('Spanish');

  // Tab and Feature configurations
  const tabsData: FeatureTab[] = [
    {
      id: 'admin',
      emoji: '✈️',
      title: 'The Administrative Bridge',
      subtitle: 'Your Flight Control Room',
      features: [
        {
          id: 'revenue',
          icon: LayoutDashboard,
          title: 'Business & Revenue Dashboard',
          description: 'See your 30-day revenue, total hours taught, and active student count at a glance.',
          badge: 'Live State'
        },
        {
          id: 'credits',
          icon: CreditCard,
          title: 'Smart Credit Tracking & Alerts',
          description: "Track session packages automatically without the spreadsheets. TTR watches each student's balance and alerts you when they are running low on credits or ghosting, allowing you to reach out proactively."
        },
        {
          id: 'timeline',
          icon: Calendar,
          title: '48-Hour Timeline',
          description: 'A clear, distraction-free view of your upcoming sessions. Click the "Go" button to launch directly into the student\'s lesson.'
        },
        {
          id: 'holidays',
          icon: Gift,
          title: 'Lesson Hooks & Holidays',
          description: 'Get notified of global holidays, birthdays, and fun observances (like "World Oceans Day") right on your dashboard to use as instant, engaging warm-ups.'
        }
      ]
    },
    {
      id: 'teaching',
      emoji: '🏫',
      title: 'The Pedagogical Playground',
      subtitle: 'Teach Better, Faster',
      features: [
        {
          id: 'catalog',
          icon: BookOpen,
          title: 'Built-in ESL Course Catalog',
          description: 'Stop scrambling for materials. Access hundreds of CEFR-aligned lessons (Pre-A1 to C1) designed for Kids, Teens, and Adults.'
        },
        {
          id: 'classroom',
          icon: Monitor,
          title: 'The Integrated Classroom',
          description: 'Teach directly inside the app. Launch gorgeous Google Slides, Canva, or Genially lessons complete with a stage toolbar guiding you through the "Discover → Practice → Produce" flow.'
        },
        {
          id: 'dta',
          icon: Bot,
          title: 'Digital Teaching Assistant (DTA)',
          description: "Meet your in-classroom AI co-pilot. Ask the DTA for on-the-fly grammar examples, vocabulary explanations, or quick games to rescue a moment that isn't landing without ever leaving the classroom."
        },
        {
          id: 'generator',
          icon: Wand2,
          title: 'AI Lesson Generator',
          description: 'Have a student obsessed with Minecraft or a highly specific business topic? Generate a bespoke, beautifully scaffolded lesson tailored to their exact CEFR level and interests in seconds.'
        }
      ]
    },
    {
      id: 'analytics',
      emoji: '📈',
      title: 'Analytics & Automation',
      subtitle: 'Smart Tracking & Automated Communication',
      features: [
        {
          id: 'placement',
          icon: GraduationCap,
          title: 'Adaptive Placement Tests',
          description: 'Remove the guesswork from student onboarding. Run adaptive CEFR placement tests that automatically generate stunning, shareable A4 PDF pedagogical reports.'
        },
        {
          id: 'radar',
          icon: TrendingUp,
          title: 'Skills Radar & Progress Tracking',
          description: 'Go far beyond basic attendance. Track 8 specific linguistic skills (including Grammar, Lexical Range, Speaking, and Pronunciation) over time using granular sparklines and radar charts.'
        },
        {
          id: 'feedback',
          icon: FileText,
          title: 'AI-Assisted Session Feedback',
          description: 'Stop staring at a blank screen after a long day of teaching. Jot down a few casual bullet points, and our AI assistant will write a polished, professional session note for parents in seconds.'
        },
        {
          id: 'translation',
          icon: Globe,
          title: 'Automated Report Translation',
          description: "Position yourself as a global educator. TTR automatically translates your placement and progress reports into the parent's native communication language."
        }
      ]
    }
  ];

  // Helper when changing tabs to automatically pick the first feature of that tab
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    const selectedTab = tabsData.find(t => t.id === tabId);
    if (selectedTab && selectedTab.features.length > 0) {
      setActiveFeatureId(selectedTab.features[0].id);
    }
  };

  // Simulated Action Resolvers
  const handleDtaAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dtaInput.trim()) return;
    setIsDtaLoading(true);

    setTimeout(() => {
      if (dtaInput.toLowerCase().includes('present perfect')) {
        setDtaResponse(
          "🍪 **Perfect Cookie Analogy for Kids:**\n\n- *Present Perfect:* 'I have eaten three cookies.' (The cookies are gone, but you can see the crumbs on my face and my tummy is full *right now*!)\n\n- *Past Simple:* 'I ate three cookies yesterday.' (A simple historic action that happened in the past, completely finished)."
        );
      } else if (dtaInput.toLowerCase().includes('passive')) {
        setDtaResponse(
          "⚙️ **Grammar Focus: Passive Voice (B1/B2)**\n\n- *Active:* 'The wind blew away the tutor's notes.'\n- *Passive:* 'The tutor's notes were blown away by the wind.'\n\n*Pro-tip:* Use Passive Voice to emphasize the action itself or when the actor is unknown/unimportant!"
        );
      } else {
        setDtaResponse(
          `🤖 **DTA Flash Answer for: "${dtaInput}"**\n\nHere is a 10-second activity to re-engage your student:\n1. Ask the student to find one green object in their room.\n2. Ask: 'What is its name, and is it a solid, liquid, or gas?'\n3. Introduce the core target grammar structure immediately.`
        );
      }
      setIsDtaLoading(false);
    }, 600);
  };

  const handleGenerateLesson = () => {
    setIsDtaLoading(true);
    setTimeout(() => {
      setGeneratorResult({
        topic: generatorTopic,
        level: generatorCEFR,
        objectives: ['Master related thematic nouns', 'Practice the "First Conditional" structure', 'Engage in a 10-minute immersive output debate'],
        warmup: 'Show images of custom items. Ask: "If you could create a shelter in 5 minutes, what block would you prioritize?"',
        presentation: 'Core reading dialog discussing creative scaffolding strategies. Introduce new vocabulary matching interests.',
        exercises: ['Fill-in-the-blank text scaffolding scenario', 'Oral production match card debate game'],
        homework: `Create a brief diary entry detailing plans using newly acquired terminology.`
      });
      setIsDtaLoading(false);
    }, 850);
  };

  const handleGenerateFeedback = () => {
    setIsDtaLoading(true);
    setTimeout(() => {
      const parentName = 'Mr. & Mrs. Rossi';
      setAiFeedbackResult(
        `Dear Parents of Lucas,\n\nI hope you are having a wonderful day. Here is a summary of Lucas's hard work in today's English session:\n\n✨ **Key Achievements:** Lucas practiced weather-related vocabulary extensively and demonstrated excellent oral reading pace and tone today. He communicates with outstanding confidence!\n\n🎯 **Avenue of Focus:** We introduced descriptive adjectives like "windy," "sunny," and "cloudy." While he showed a strong understanding of weather conditions, he momentarily struggled with distinguishing the noun "wind" /wɪnd/ from its adjective form "windy".\n\n📝 **Homework Assignment:** Complete Exercise B on Page 12 of the Coursebook. We will quickly review his answers during our warm-up next lesson.\n\nKeep up the spectacular work, Lucas!\n\nBest regards,\nTeachers Together Certified ESL Tutor`
      );
      setFeedbackTranslated(false);
      setIsDtaLoading(false);
    }, 700);
  };

  const handleTranslateFeedback = (lang: string) => {
    setIsDtaLoading(true);
    setTimeout(() => {
      if (lang === 'Spanish') {
        setAiFeedbackResult(
          `Estimados padres de Lucas,\n\nEspero que se encuentren muy bien. Aquí tienen un resumen del excelente trabajo de Lucas en la sesión de inglés de hoy:\n\n✨ **Logros clave:** Lucas practicó extensamente el vocabulario relacionado con el clima y demostró un excelente ritmo y tono de lectura oral. ¡Se comunica con muchísima confianza!\n\n🎯 **Área de enfoque:** Introdujimos adjetivos descriptivos como "windy" (ventoso), "sunny" (soleado) y "cloudy" (nublado). Aunque mostró una gran comprensión, se confundió momentáneamente diferenciando el sustantivo "wind" del adjetivo "windy".\n\n📝 **Tarea asignada:** Completar el Ejercicio B en la página 12 del cuaderno de trabajo.\n\n¡Sigue así, Lucas!\n\nAtentamente,\nDocente de Teachers Together English`
        );
      } else if (lang === 'Japanese') {
        setAiFeedbackResult(
          `ルーカス君の保護者様、\n\nいつも大変お世話になっております。本日の英語レッスンの様子をご報告いたします：\n\n✨ **主な成果:** ルーカス君は天候に関する語彙を熱心に練習し、素晴らしい音読ペースと表現力を見せてくれました。自信を持ってハキハキと発言しています！\n\n🎯 **強化・復習ポイント:** 天気の形容詞（"windy"、"sunny"、"cloudy"）の学習を行いました。内容自体はよく理解していましたが、名詞 "wind" と形容詞 "windy" の使い分けに一部混乱が見られました。\n\n📝 **宿題:** ワークブック12ページの練習問題Bを完成させてください。\n\nルーカス君、この調子で頑張りましょう！\n\nTeachers Together 認定ESL講師より`
        );
      } else {
        setAiFeedbackResult(
          `Cher(s) parents de Lucas,\n\nVoici le compte-rendu de notre leçon d'aujourd'hui. Lucas a fait de grands progrès avec le vocabulaire météo. Il a brièvement confondu le nom "wind" avec l'adjectif "windy", mais a vite corrigé son erreur.\n\nDevoirs: Exercice B, page 12.`
        );
      }
      setFeedbackTranslated(true);
      setIsDtaLoading(false);
    }, 600);
  };

  // Render helper for simulated UI state previews on the right
  const renderDashboardPreview = () => {
    switch (activeFeatureId) {
      case 'revenue':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-6">
            <div className="flex justify-between items-center border-b border-border-gray pb-4">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-teal uppercase">ESL Business Engine</span>
                <h4 className="text-sm font-black text-indigo-dark font-display">Tutor Command Center</h4>
              </div>
              <span className="text-xs bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full font-bold flex items-center gap-1 border border-emerald-100">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span> Live Status
              </span>
            </div>

            {/* Metric Cards Grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-gradient-to-br from-indigo-50 to-indigo/10 p-3 rounded-xl border border-indigo-100/50">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">30-Day Sales</p>
                <p className="text-lg font-black text-indigo mt-0.5">$4,850</p>
                <p className="text-[9px] text-emerald-600 font-bold mt-0.5">↑ 18.2% vs last mo</p>
              </div>
              <div className="bg-gradient-to-br from-teal-50 to-teal/10 p-3 rounded-xl border border-teal-100/50">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Hours Taught</p>
                <p className="text-lg font-black text-teal-dark mt-0.5">120 hrs</p>
                <p className="text-[9px] text-slate-500 font-bold mt-0.5">Averaging 28/wk</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple/10 p-3 rounded-xl border border-purple-100/50 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Active Clients</p>
                  <p className="text-lg font-black text-slate-800 mt-0.5">24</p>
                </div>
                <p className="text-[9px] text-indigo font-bold mt-0.5">94% Retention</p>
              </div>
            </div>

            {/* Quick Chart Simulator */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-extrabold text-slate-600 uppercase tracking-wider">
                <span>Revenue Growth Tracking</span>
                <span>Target: $5k / Mo</span>
              </div>
              <div className="h-20 flex items-end gap-1.5 pt-4 border-b border-l border-slate-200 pl-2">
                {[35, 45, 40, 55, 62, 70, 85, 92].map((height, i) => (
                  <div key={i} className="flex-1 group relative flex flex-col items-center">
                    <div 
                      className="w-full bg-indigo hover:bg-teal rounded-t-sm transition-all duration-300 relative cursor-pointer"
                      style={{ height: `${height}%` }}
                    >
                      <span className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-800 text-white font-mono text-[8px] py-0.5 px-1 rounded transition-opacity whitespace-nowrap pointer-events-none">
                        ${height * 55}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[8px] font-bold text-slate-400 uppercase tracking-widest px-2">
                <span>Oct</span>
                <span>Nov</span>
                <span>Dec</span>
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>Today</span>
              </div>
            </div>
          </div>
        );

      case 'credits':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-rose-500 uppercase">Automated Alert Guard</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black">Smart Credits Tracking</h4>
              </div>
              <span className="text-[10px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded font-extrabold border border-rose-100">
                2 Actions Needed
              </span>
            </div>

            {/* Simulated Active Credits Table */}
            <div className="space-y-2.5">
              {[
                { name: 'Yuki Tanaka', total: 10, remaining: 1, status: 'warning', text: 'Low Balance: Email scheduled' },
                { name: 'Lucas Rossi', total: 20, remaining: 0, status: 'danger', text: 'Stale State: Account paused (No ghosting rule)' },
                { name: 'Chloe Dubois', total: 8, remaining: 6, status: 'good', text: 'Healthy package balance' },
                { name: 'Markus Weber', total: 12, remaining: 11, status: 'good', text: 'Recently renewed' }
              ].map((item, idx) => (
                <div key={idx} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between text-xs transition-colors hover:bg-slate-100/50">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-800">{item.name}</p>
                    <p className="text-[9px] text-slate-500 font-medium">{item.text}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block tracking-wider leading-none">Remaining</span>
                      <strong className={`text-sm font-black ${
                        item.status === 'danger' ? 'text-rose-600' : item.status === 'warning' ? 'text-amber-600' : 'text-emerald-700'
                      }`}>
                        {item.remaining} <span className="text-slate-400 text-[10px] normal-case font-normal">/ {item.total}</span>
                      </strong>
                    </div>

                    {/* Alert Badge Trigger */}
                    {item.status === 'warning' && (
                      <button 
                        onClick={() => alert(`Review automatic balance notification sent to Yuki: "${item.name} has only 1 prepaid credit remaining."`)}
                        className="px-2 py-1 bg-amber-500 text-white font-extrabold text-[9px] rounded uppercase tracking-wider hover:bg-amber-600 transition-colors cursor-pointer shrink-0"
                      >
                        Send Alert
                      </button>
                    )}
                    {item.status === 'danger' && (
                      <button 
                        onClick={() => alert(`Review proactive renewal offer compiled for Lucas: "Special 10% next package incentive."`)}
                        className="px-2 py-1 bg-rose-600 text-white font-extrabold text-[9px] rounded uppercase tracking-wider hover:bg-rose-700 transition-colors cursor-pointer shrink-0 animate-pulse"
                      >
                        Re-engage
                      </button>
                    )}
                    {item.status === 'good' && (
                      <span className="w-2 h-2 bg-emerald-500 rounded-full mr-1 shrink-0"></span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'timeline':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-indigo uppercase">Distraction-Free Agenda</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black">48-Hour Session Timeline</h4>
              </div>
              <span className="text-[9px] font-mono text-slate-400">
                Friday June 5th
              </span>
            </div>

            {/* Timeline Cards */}
            <div className="space-y-3 relative before:absolute before:top-2 before:bottom-2 before:left-3 before:w-0.5 before:bg-slate-200/70">
              {[
                { time: '09:00 AM', student: 'Yuki Tanaka', lesson: 'Lesson 42: Food & Table Etiquette', active: true },
                { time: '11:30 AM', student: 'Markus Weber', lesson: 'Classroom C1: Advanced Pitch Presentation', active: false },
                { time: '03:15 PM', student: 'Chloe Dubois', lesson: 'Kids Primary 2: Animals around the Farm', active: false },
              ].map((session, idx) => (
                <div key={idx} className="flex gap-4 items-start pl-8 relative">
                  {/* Custom timeline circle bullet indicator */}
                  <div className={`absolute left-1.5 top-2.5 w-3.5 h-3.5 rounded-full border-2 bg-white flex items-center justify-center transition-all ${
                    session.active ? 'border-teal bg-teal scale-110 shadow-sm' : 'border-slate-300'
                  }`}>
                    {session.active && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                  </div>

                  <div className={`flex-grow p-3 rounded-xl border transition-all ${
                    session.active 
                      ? 'bg-lavender/35 border-indigo/35 shadow-sm' 
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}>
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="font-mono text-[9px] font-black text-indigo tracking-wider uppercase block">{session.time}</span>
                        <h5 className="font-black text-slate-800 text-xs mt-0.5">{session.student}</h5>
                        <p className="text-[10px] text-slate-500 font-medium leading-normal mt-0.5">{session.lesson}</p>
                      </div>

                      {session.active ? (
                        <button 
                          onClick={() => alert(`Launching Interactive Classroom with Yuki Tanaka! Launching materials, checking microphone, loading CEFR Level A2 Lesson 42 slides...`)}
                          className="px-3.5 py-1.5 bg-indigo text-white font-extrabold text-[10px] rounded-lg shadow-sm hover:bg-indigo-light transition-all cursor-pointer flex items-center gap-1 shrink-0 bg-indigo"
                        >
                          <Play className="w-3 h-3 fill-current whitespace-nowrap" /> GO
                        </button>
                      ) : (
                        <span className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider block self-center shrink-0">
                          Scheduled
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'holidays':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-teal-dark uppercase block">Engagement Launchpad</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black">Lesson Hooks & World Observances</h4>
              </div>
              <span className="p-1 px-2.5 bg-teal/10 text-teal-dark font-extrabold text-[9px] rounded-full">
                💡 This Week
              </span>
            </div>

            {/* List of Holiday Hooks */}
            <div className="grid grid-cols-1 gap-2.5">
              {[
                { title: '🌊 World Oceans Day', date: 'June 8th', hook: 'Topic Suggestion: Coral Reef Preservation & Fish vocabulary.', hasSlide: true },
                { title: '🎂 Yuki Tanaka\'s Birthday', date: 'June 10th', hook: 'Trigger celebration banner on classroom load! 🎉', hasSlide: false },
                { title: '🍦 National Ice Cream Day', date: 'June 12th', hook: 'Fun icebreaker challenge comparing weird ice-cream flavors across cultures.', hasSlide: true }
              ].map((holiday, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between hover:bg-slate-100/50 transition-colors">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[9px] font-mono font-bold text-slate-400 block">{holiday.date}</span>
                      <h5 className="font-extrabold text-slate-800 text-xs leading-tight mt-0.5">{holiday.title}</h5>
                    </div>
                    {holiday.hasSlide && (
                      <span className="bg-teal text-white text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded flex items-center gap-0.5 shrink-0">
                        <Sparkles className="w-2 h-2" /> Slide Ready
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium leading-relaxed mt-2 italic bg-white/70 p-1.5 rounded border border-slate-100">
                    "{holiday.hook}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'catalog':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-indigo uppercase">Interactive Catalog</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black">Pre-Indexed ESL Courseware</h4>
              </div>
              <span className="text-[9px] bg-indigo-50 text-indigo px-1.5 py-0.5 rounded font-extrabold">
                600+ PDF/Slide Lessons
              </span>
            </div>

            {/* Mini Search Bar */}
            <div className="flex gap-1.5">
              <input 
                type="text" 
                placeholder="Search level, topic, or age..." 
                className="flex-grow border border-slate-300 rounded-lg text-[11px] px-2.5 py-1 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo focus:bg-white"
                readOnly
                value="At the Supermarket"
              />
              <button className="bg-indigo text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">Filter</button>
            </div>

            {/* Simulated Course Cards */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { title: 'Kids Intro A1', label: 'Fruits & Veggies', pages: 28, color: 'border-l-indigo-light' },
                { title: 'Teen Speaking A2', label: 'Going to the Cinema', pages: 32, color: 'border-l-teal' },
                { title: 'Business B2', label: 'Introductory Negotiation', pages: 40, color: 'border-l-purple-500' },
                { title: 'Adult Grammar C1', label: 'Conditionals & Rhetoric', pages: 35, color: 'border-l-slate-600' }
              ].map((c, i) => (
                <div key={i} className={`p-2 bg-slate-50 rounded-lg border border-slate-200 border-l-4 ${c.color} text-left flex flex-col justify-between hover:bg-slate-100/50 cursor-pointer`}>
                  <div>
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest block leading-none">{c.title}</span>
                    <h5 className="font-bold text-slate-800 text-[10px] mt-1 leading-tight">{c.label}</h5>
                  </div>
                  <div className="flex justify-between items-center text-[8.5px] text-slate-500 mt-2 font-medium">
                    <span>{c.pages} interactive slides</span>
                    <ChevronRight className="w-2.5 h-2.5 text-slate-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'classroom':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-teal-dark uppercase block">Pedagogical Canvas</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black">The Custom Slide Stage</h4>
              </div>
              <span className="px-2 py-0.5 bg-teal/10 text-teal-dark font-black text-[9px] rounded-full uppercase tracking-wider animate-pulse">
                Teaching Stage Open
              </span>
            </div>

            {/* Simulated active workspace layout */}
            <div className="border border-slate-300 rounded-xl bg-slate-900 aspect-video overflow-hidden relative flex flex-col justify-end text-white">
              {/* Back slide display */}
              <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-b from-indigo-950/90 to-indigo-900/95 text-center">
                <div className="flex justify-between text-[8px] font-extrabold tracking-wider uppercase text-teal">
                  <span>Slide 12 of 35</span>
                  <span>CEFR Level A2 Unit 4</span>
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] font-black bg-teal/20 text-teal border border-teal/30 rounded px-1.5 py-0.5">DISCOVER PHASE</span>
                  <h5 className="text-xs font-serif font-bold text-indigo-100 leading-tight">"Where are we going today?"</h5>
                  <p className="text-[9px] text-slate-300 scale-95 uppercase leading-none">Find the hidden apples in the picture!</p>
                </div>

                {/* Simulated colorful classroom vector game space */}
                <div className="flex justify-center gap-1.5 py-1">
                  <div className="w-8 h-8 rounded bg-amber-500/80 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center text-[10px] cursor-pointer" title="Interactive Fruit element">🍎</div>
                  <div className="w-8 h-8 rounded bg-indigo-500/80 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center text-[10px] cursor-pointer" title="Interactive Store element">🏬</div>
                  <div className="w-8 h-8 rounded bg-emerald-500/80 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center text-[10px] cursor-pointer" title="Interactive basket element">🧺</div>
                </div>
              </div>

              {/* Toolbar */}
              <div className="bg-slate-800/95 backdrop-blur-sm border-t border-slate-700 p-1.5 flex justify-between items-center z-10 text-[8.5px]">
                <div className="flex gap-1">
                  <button className="bg-slate-700/60 p-1 rounded hover:bg-slate-600 transition-colors cursor-pointer" title="Toggle laser pointer">🔴 Laser</button>
                  <button className="bg-slate-700/60 p-1 rounded hover:bg-slate-600 transition-colors cursor-pointer" title="Toggle pen annotations">✏️ Draw</button>
                  <button className="bg-teal text-slate-900 font-bold p-1 rounded hover:bg-teal-light transition-all cursor-pointer" title="Next Discovery Phase">Discover Unit</button>
                </div>
                <div className="flex gap-1 font-mono">
                  <button className="px-1.5 py-0.5 bg-slate-700 rounded text-slate-300">◀</button>
                  <span className="text-[8px] text-slate-300 self-center">Slide Stage</span>
                  <button className="px-1.5 py-0.5 bg-slate-700 rounded text-slate-300">▶</button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'dta':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-indigo uppercase">AI Classroom Co-Pilot</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black">Digital Teaching Assistant (DTA)</h4>
              </div>
              <span className="text-[9px] bg-teal-100 text-teal-dark px-2 py-0.5 rounded-full font-bold">
                Online Chat Engine
              </span>
            </div>

            {/* Simulator Chat Flow */}
            <div className="space-y-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="flex gap-2 items-start text-xs">
                <div className="w-6 h-6 rounded-full bg-indigo text-white flex items-center justify-center font-extrabold uppercase text-[10px] shrink-0">
                  T
                </div>
                <div className="bg-indigo-50 border border-indigo-100/50 p-2 rounded-xl rounded-tl-none">
                  <p className="text-[9px] text-indigo font-bold">Your Live Query</p>
                  <p className="text-slate-800 leading-normal text-[10.5px] mt-0.5 font-medium">{dtaInput}</p>
                </div>
              </div>

              <div className="flex gap-2 items-start text-xs">
                <div className="w-6 h-6 rounded-full bg-teal text-slate-900 flex items-center justify-center font-extrabold uppercase text-[10px] shrink-0">
                  DTA
                </div>
                <div className="bg-white border border-slate-200 p-2.5 rounded-xl rounded-tl-none flex-grow">
                  <p className="text-[9px] text-teal-dark font-black tracking-wider uppercase">Copilot Instant Answer</p>
                  
                  {isDtaLoading ? (
                    <div className="flex gap-1 py-2 italic text-slate-400 text-[10px]">
                      <span className="animate-bounce">●</span>
                      <span className="animate-bounce [animation-delay:0.2s]">●</span>
                      <span className="animate-bounce [animation-delay:0.4s]">●</span>
                      <span>DTA is formulating rules...</span>
                    </div>
                  ) : (
                    <p className="text-slate-700 leading-normal text-[10px] mt-1 whitespace-pre-line text-left font-medium">
                      {dtaResponse}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Suggestions to click */}
            <form onSubmit={handleDtaAsk} className="flex gap-1.5">
              <input 
                type="text" 
                value={dtaInput}
                onChange={(e) => setDtaInput(e.target.value)}
                placeholder="Ask DTA grammar, prompt, or games..." 
                className="flex-grow border border-slate-300 rounded-lg text-[11px] px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-indigo focus:bg-white"
              />
              <button 
                type="submit"
                disabled={isDtaLoading}
                className="bg-indigo text-white hover:bg-indigo-light p-1.5 px-3 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 cursor-pointer"
              >
                Ask Assist
              </button>
            </form>
            
            <div className="flex gap-2 text-[8.5px] font-bold text-slate-400 uppercase tracking-widest justify-center">
              <span>Try:</span>
              <button 
                onClick={() => { setDtaInput('Explain passive voice'); }} 
                className="text-indigo hover:underline hover:text-indigo-light"
              >
                "Passive voice B1"
              </button>
              <span>•</span>
              <button 
                onClick={() => { setDtaInput('10-second warm-up game'); }} 
                className="text-indigo hover:underline hover:text-indigo-light"
              >
                "Fun warm-up"
              </button>
            </div>
          </div>
        );

      case 'generator':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-rose-500 uppercase">Bespoke Creator Room</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black">AI Custom Lesson Generator</h4>
              </div>
              <span className="p-1 px-2.5 bg-rose-50 text-rose-600 font-extrabold text-[9px] rounded-full flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> High-Utility Engine
              </span>
            </div>

            <div className="space-y-3 text-left">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">CEFR Target Level</label>
                  <select 
                    value={generatorCEFR}
                    onChange={(e) => setGeneratorCEFR(e.target.value)}
                    className="w-full mt-1 border border-slate-300 rounded-lg text-xs px-2 py-1.5 bg-slate-50 cursor-pointer"
                  >
                    <option>Pre-A1 (Phonics/Vowels)</option>
                    <option>A2 (Elementary)</option>
                    <option>B2 (Intermediate Upper)</option>
                    <option>C1 (Advanced Fluent)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Niche/Interest Area</label>
                  <input 
                    type="text" 
                    value={generatorTopic}
                    onChange={(e) => setGeneratorTopic(e.target.value)}
                    className="w-full mt-1 border border-slate-300 rounded-lg text-xs px-2 py-1 bg-slate-50 focus:outline-none focus:ring-1 focus:ring-indigo focus:bg-white"
                  />
                </div>
              </div>

              <button 
                onClick={handleGenerateLesson}
                disabled={isDtaLoading}
                className="w-full bg-indigo text-white hover:bg-indigo-light text-xs font-extrabold py-2 rounded-xl shadow-sm cursor-pointer hover:scale-[1.01] transition-all flex items-center justify-center gap-1.5"
              >
                {isDtaLoading ? 'AI Scaffolding in Progress...' : '✨ Generate Tailwind Lesson Slides & Scaffolding Plan'}
              </button>

              {/* Show Generated Lesson Detail Container */}
              {generatorResult ? (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-2 text-[10.5px]">
                  <p className="font-extrabold text-indigo-dark border-b border-slate-200 pb-1 flex items-center gap-1 text-[11px]">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Lesson Scaffolding Plan Saved!
                  </p>
                  <div>
                    <h6 className="font-black text-slate-700">🎯 Learning Objectives:</h6>
                    <ul className="list-disc pl-4 text-slate-600 text-[10px] space-y-0.5 font-medium">
                      {generatorResult.objectives.map((o: any, idx: number) => <li key={idx}>{o}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h6 className="font-black text-slate-700">🎬 Warm-up Active Phase:</h6>
                    <p className="text-slate-600 italic text-[10px] font-medium">"{generatorResult.warmup}"</p>
                  </div>
                  <div>
                    <h6 className="font-black text-slate-700">📖 Home reinforcement assignment:</h6>
                    <p className="text-slate-600 text-[10px] font-medium">{generatorResult.homework}</p>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 p-6 rounded-xl border border-dashed border-slate-300 text-center text-[11px] text-slate-400 font-medium">
                  Select key values above and click "Generate" to simulate a custom scaffolded curriculum outline in real-time.
                </div>
              )}
            </div>
          </div>
        );

      case 'placement':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-teal-dark uppercase">Onboarding Masterclass</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black">Adaptive CEFR Placement Report</h4>
              </div>
              <button 
                onClick={() => alert(`A4 Placement Report for Yuki Tanaka compiled. Downloading PDF...`)}
                className="p-1.5 px-2.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-[9px] font-bold flex items-center gap-1 cursor-pointer hover:bg-emerald-100 transition-colors"
              >
                <Download className="w-3 h-3" /> PDF Export
              </button>
            </div>

            {/* Adaptive report template preview */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-3 text-xs">
              <div className="flex justify-between items-start border-b border-slate-200 pb-2">
                <div>
                  <h5 className="font-black text-slate-800">Placement Test: Yuki Tanaka</h5>
                  <p className="text-[9px] text-slate-500 font-medium">Test date: June 1st, 2026</p>
                </div>
                <span className="px-2 py-0.5 bg-indigo text-white font-extrabold text-[10px] rounded uppercase tracking-wider">
                  CEFR A2
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[9.5px]">
                <div className="bg-white p-2 rounded border border-slate-150">
                  <span className="font-bold text-slate-400 uppercase text-[8px] tracking-wider block">Grammar Score</span>
                  <strong className="text-indigo text-xs">A2 (78%)</strong>
                  <p className="text-[7px] text-slate-500 font-medium mt-0.5">Slight confusion in continuous state.</p>
                </div>
                <div className="bg-white p-2 rounded border border-slate-150">
                  <span className="font-bold text-slate-400 uppercase text-[8px] tracking-wider block">Fluency Range</span>
                  <strong className="text-teal-dark text-xs font-black">B1 (Good pace)</strong>
                  <p className="text-[7px] text-slate-500 font-medium mt-0.5">Confident phonetic output loops.</p>
                </div>
              </div>

              <div className="space-y-1">
                <span className="font-extrabold text-slate-700 uppercase text-[8px] tracking-wider block">Assessed Syllabus Progression Pathway:</span>
                <div className="p-2 bg-white rounded border border-slate-150 text-[9px] font-medium leading-relaxed text-slate-600">
                  We recommend kicking off syllabus modules at <strong>Level A2 - Unit 4: Narrative Weather Adjectives</strong>, continuing through to continuous-state dialogue modules.
                </div>
              </div>
            </div>
          </div>
        );

      case 'radar':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-indigo uppercase">Granular Progress Tracker</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black">8 Specific Linguistic Skills Radar</h4>
              </div>
              <span className="text-[9.5px] font-mono text-slate-400">
                12-Week Growth Sparklines
              </span>
            </div>

            {/* Skills Radar Representation */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                {[
                  { label: 'Grammar Accuracy', val: 78, trend: 'up' },
                  { label: 'Lexical Range Tier', val: 64, trend: 'up' },
                  { label: 'Fluency & Pacing', val: 82, trend: 'up' },
                  { label: 'Phonetics & Pronunciation', val: 70, trend: 'up' },
                ].map((skill, idx) => (
                  <div key={idx} className="space-y-1 text-left text-xs">
                    <div className="flex justify-between text-[10px] font-medium text-slate-600">
                      <span>{skill.label}</span>
                      <span className="font-bold text-slate-800">{skill.val}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full w-full overflow-hidden flex">
                      <div className="h-full bg-indigo rounded-full transition-all duration-500" style={{ width: `${skill.val}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                {[
                  { label: 'Listening Comprehension', val: 90, trend: 'up' },
                  { label: 'Reading Comprehension', val: 85, trend: 'up' },
                  { label: 'Collocation Usage', val: 45, trend: 'down' },
                  { label: 'Socio-linguistic Fluency', val: 68, trend: 'up' },
                ].map((skill, idx) => (
                  <div key={idx} className="space-y-1 text-left text-xs">
                    <div className="flex justify-between text-[10px] font-medium text-slate-600">
                      <span>{skill.label}</span>
                      <span className="font-bold text-slate-800">{skill.val}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full w-full overflow-hidden flex">
                      <div className="h-full bg-teal rounded-full transition-all duration-500" style={{ width: `${skill.val}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-2.5 bg-indigo-50/50 rounded-xl border border-indigo-100/50 text-left text-[9.5px] leading-relaxed text-slate-500 font-medium">
              📊 <strong>Skills Radar Diagnostics:</strong> High passive listening competence. Concentrating core focus loops on active collocation construction exercises.
            </div>
          </div>
        );

      case 'feedback':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-rose-500 uppercase">Automated Parent Notes</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black">AI-Assisted Session Feedback</h4>
              </div>
              <span className="p-1 px-2.5 bg-rose-50 text-rose-600 font-extrabold text-[9px] rounded-full flex items-center gap-1">
                <Flame className="w-2.5 h-2.5 animate-pulse" /> Post-Class Lifesaver
              </span>
            </div>

            <div className="space-y-3 text-left">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Your Casual Classroom Scribbles</label>
                <textarea 
                  value={casualNotes}
                  onChange={(e) => setCasualNotes(e.target.value)}
                  className="w-full mt-1 border border-slate-300 rounded-lg text-[10px] p-2.5 bg-slate-50 font-medium focus:outline-none focus:ring-1 focus:ring-indigo focus:bg-white"
                  rows={2}
                />
              </div>

              <button 
                onClick={handleGenerateFeedback}
                disabled={isDtaLoading}
                className="w-full bg-gradient-to-r from-indigo to-indigo-light text-white text-xs font-extrabold py-2 rounded-xl shadow-sm cursor-pointer hover:scale-[1.01] transition-all flex items-center justify-center gap-1"
              >
                {isDtaLoading ? 'Crafting Eloquent Summary...' : '✍️ Write Polished Session Note for Parents'}
              </button>

              {/* Display Generated Note */}
              {aiFeedbackResult ? (
                <div className="space-y-2">
                  <div className="bg-white p-3 rounded-xl border-2 border-indigo/20 space-y-2 relative">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-1.5 text-[9.5px] font-extrabold text-slate-400 uppercase tracking-wider">
                      <span>Preview Draft</span>
                      <span>{feedbackTranslated ? 'Auto-translated' : 'Core English'}</span>
                    </div>
                    <p className="text-slate-700 leading-normal text-[9.5px] whitespace-pre-line text-left font-medium h-32 overflow-y-auto">
                      {aiFeedbackResult}
                    </p>

                    <div className="flex gap-1.5 pt-2 border-t border-slate-100 z-10 relative">
                      <span className="text-[8.5px] text-slate-400 self-center font-bold">Translate for Parent:</span>
                      <button 
                        onClick={() => handleTranslateFeedback('Spanish')} 
                        className="px-2 py-0.5 bg-slate-100 font-bold hover:bg-slate-200 text-slate-600 text-[8.5px] rounded transition-colors cursor-pointer"
                      >
                        Español
                      </button>
                      <button 
                        onClick={() => handleTranslateFeedback('Japanese')} 
                        className="px-2 py-0.5 bg-slate-100 font-bold hover:bg-slate-200 text-slate-600 text-[8.5px] rounded transition-colors cursor-pointer"
                      >
                        日本語
                      </button>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(aiFeedbackResult);
                          alert('Copied to Clipboard!');
                        }}
                        className="px-2.5 py-0.5 bg-indigo text-white font-extrabold text-[8.5px] rounded ml-auto hover:bg-indigo-light transition-all cursor-pointer flex items-center gap-0.5"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 p-6 rounded-xl border border-dashed border-slate-300 text-center text-[11px] text-slate-400 font-medium">
                  Click "Write Note" above to watch your messy classroom bullet points blossom into elegant parent summaries immediately.
                </div>
              )}
            </div>
          </div>
        );

      case 'translation':
        return (
          <div className="bg-cool-white border-2 border-indigo/20 rounded-2xl p-6 shadow-sm font-sans space-y-4">
            <div className="flex justify-between items-center border-b border-border-gray pb-3">
              <div>
                <span className="text-[10px] font-extrabold tracking-wider text-indigo uppercase">Global Educator Extension</span>
                <h4 className="text-sm font-black text-indigo-dark font-display font-black font-black">Automated Report Translation</h4>
              </div>
              <span className="text-[9px] bg-indigo-50 text-indigo px-1.5 py-0.5 rounded font-extrabold">
                12+ Target Languages
              </span>
            </div>

            {/* Interactive Selector Mock */}
            <div className="space-y-3 font-sans text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 font-bold text-[10px] uppercase tracking-wide">Target Language:</span>
                <select 
                  value={placementLanguage}
                  onChange={(e) => setPlacementLanguage(e.target.value)}
                  className="border border-slate-300 rounded-lg text-xs px-2.5 py-1 bg-slate-50 cursor-pointer"
                >
                  <option>Spanish</option>
                  <option>Japanese</option>
                  <option>Chinese (Mandarin)</option>
                  <option>French</option>
                  <option>Italian</option>
                </select>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2 text-[10.5px]">
                <p className="font-extrabold text-indigo border-b border-slate-200 pb-1 uppercase tracking-wide text-[9px]">
                  Simulated Translated Diagnostic Feedback Report
                </p>
                <div className="text-slate-600 font-medium leading-relaxed italic">
                  {placementLanguage === 'Japanese' ? (
                    "「能力診断評価：ルーカス君は天候に関する形容詞の表現力を大幅に高め、確かな英会話の自信を獲得しています。英語を自発的に組み立てる力も飛躍的に向上中！」"
                  ) : placementLanguage === 'Spanish' ? (
                    "«Evaluación del progreso de Lucas: Ha mejorado enormemente su expresión verbal en general y demostró un vocabulario meteorológico sólido con una pronunciación estelar»."
                  ) : placementLanguage === 'Mandarin' ? (
                    "“评估进度报告：卢卡斯大大提升了气象学英语表达能力，他的对话自信心展示了极佳的阶段成就，整体发育顺利行进中！”"
                  ) : (
                    `"Diagnostic feedback properly converted into ${placementLanguage}! No language barrier ever blocks clear professional alignment between tutor and parent again."`
                  )}
                </div>
              </div>

              <div className="p-3 bg-teal/10 rounded-xl border border-teal/20 text-[9.5px] leading-relaxed text-teal-dark font-medium">
                🌍 <strong>Global Parent Partnership:</strong> By sending translated updates, tutors decrease parental anxiety, increase retention packages, and enjoy stronger family endorsements.
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="features" className="py-24 bg-cool-white relative overflow-hidden border-b border-border-gray">
      {/* Background Decorative Mesh Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-lavender/30 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Header area */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-lavender border border-indigo/20 rounded-full">
            <Sparkles className="w-4 h-4 text-indigo" />
            <span className="text-[11px] font-extrabold text-indigo tracking-widest uppercase">Everything around the lesson. Handled.</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-indigo-dark tracking-tight leading-tight font-display">
            The all-in-one platform built specifically for independent ESL tutors.
          </h2>
          
          <p className="text-base sm:text-lg text-slate-500 font-medium leading-relaxed">
            Schedule students, track credits, deliver interactive CEFR-aligned lessons, and generate AI-assisted feedback—all from one professional command center.
          </p>
        </div>

        {/* Tab System Selector */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-12 font-sans">
          {tabsData.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`py-3.5 px-6 rounded-2xl text-sm font-black transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                  isActive 
                    ? 'bg-indigo text-white border-indigo shadow-md scale-[1.02]' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo/40 hover:bg-slate-50'
                }`}
              >
                <span className="text-lg">{tab.emoji}</span>
                <div className="text-left">
                  <p className="leading-none text-xs uppercase tracking-wider opacity-70">Pillar</p>
                  <p className="leading-tight mt-0.5">{tab.title.replace('The ', '')}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Core Layout Grid: Features on left, Simulated Interactive Panel on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Features Card List */}
          <div className="lg:col-span-6 space-y-4">
            <div className="mb-2">
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-slate-400 block font-mono">Current Focus Area</span>
              <h3 className="text-xl font-black text-slate-800 font-display">
                {tabsData.find(t => t.id === activeTab)?.subtitle}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {tabsData.find(t => t.id === activeTab)?.features.map((feature) => {
                const isSelected = activeFeatureId === feature.id;
                const IconComponent = feature.icon;

                return (
                  <div
                    key={feature.id}
                    onClick={() => setActiveFeatureId(feature.id)}
                    className={`p-4 rounded-2xl border-2 transition-all text-left cursor-pointer relative group flex gap-4 ${
                      isSelected 
                        ? 'bg-white border-indigo shadow-md relative z-10' 
                        : 'bg-white/60 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {/* Selected highlight line */}
                    {isSelected && (
                      <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-indigo rounded-l-full"></div>
                    )}

                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected ? 'bg-indigo text-white' : 'bg-lavender text-indigo group-hover:bg-indigo group-hover:text-white'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-black text-slate-800 text-sm">{feature.title}</h4>
                        {feature.badge && (
                          <span className="text-[8px] bg-indigo text-white font-mono font-bold px-1 py-0.2 rounded uppercase">
                            {feature.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <ChevronRight className={`w-5 h-5 text-slate-300 self-center ml-auto transition-transform ${
                      isSelected ? 'text-indigo translate-x-1' : 'group-hover:text-slate-400'
                    }`} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive live representation wrapper */}
          <div className="lg:col-span-6 sticky top-28 bg-transparent">
            <div className="bg-slate-100 border-2 border-slate-200/80 p-1 rounded-3xl relative">
              
              {/* Window Frame Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200/60 font-sans text-xs bg-slate-50 rounded-t-3xl text-slate-500 font-medium">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 bg-rose-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-200/50 rounded-md px-3.5 py-1 font-mono text-[9px] text-slate-500 tracking-tight">
                  <span className="text-slate-300">https://</span>
                  <span>app.teacherstogether.com/dashboard/</span>
                  <span className="text-teal font-black">{activeFeatureId}</span>
                </div>
                <div className="w-12"></div>
              </div>

              {/* Display Canvas with beautiful animations */}
              <div className="bg-slate-50 p-6 rounded-b-[22px] min-h-[400px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeatureId}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="w-full"
                  >
                    {renderDashboardPreview()}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Decorative note */}
              <div className="mt-4 text-center px-4 font-sans text-[10.5px] text-slate-400 font-bold leading-normal">
                💡 <span className="text-slate-500">Interactive Classroom Hub Preview:</span> Click the feature cards on the left to swap the simulated live command dashboard interface above.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
