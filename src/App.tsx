import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Home, 
  Trophy, 
  UserCheck, 
  HelpCircle, 
  Swords, 
  Clock, 
  Calendar, 
  ShieldAlert, 
  RefreshCw, 
  Zap, 
  Share2, 
  Youtube, 
  Award,
  Sparkles,
  Smartphone,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  Heart
} from 'lucide-react';
import { Registration, PrizeItem } from './types';
import FireParticles from './components/FireParticles';
import IntroAnimation from './components/IntroAnimation';
import PrizeCard from './components/PrizeCard';
import RegistrationForm from './components/RegistrationForm';
import MyTickets from './components/MyTickets';
import ContactSection from './components/ContactSection';
import HomeSlider from './components/HomeSlider';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeTab, setActiveTab] = useState<'home' | 'tournament' | 'registration' | 'help'>('home');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [regSubTab, setRegSubTab] = useState<'form' | 'tickets'>('form');
  const [tickerCount, setTickerCount] = useState(148);

  const adminWhatsApp = '8801700000000'; // Dhaka regional help desk number placeholder

  // Initialize cached registrations from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('dh_tournament_registrations');
      if (saved) {
        setRegistrations(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load local registrations', e);
    }

    // Live registration slot ticker loop
    const interval = setInterval(() => {
      setTickerCount((prev) => prev + (Math.random() > 0.82 ? 1 : 0));
    }, 18000);

    return () => clearInterval(interval);
  }, []);

  // Scroll to top of the page when changing tabs or registration sub-tabs
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab, regSubTab]);

  const handleRegistrationSuccess = (newTicket: Registration) => {
    setRegistrations((prev) => {
      const updated = [...prev, newTicket];
      localStorage.setItem('dh_tournament_registrations', JSON.stringify(updated));
      return updated;
    });
    // Toggle sub-tab to tickets list immediately so they see the badge
    setRegSubTab('tickets');
  };

  const handleDeleteTicket = (id: string) => {
    try {
      const filtered = registrations.filter((t) => t.id !== id);
      setRegistrations(filtered);
      localStorage.setItem('dh_tournament_registrations', JSON.stringify(filtered));
    } catch (e) {
      console.error(e);
    }
  };

  const prizesList: PrizeItem[] = [
    {
      rank: 1,
      title: 'Monthly Topup 💎',
      bengaliTitle: 'প্রথম পুরস্কার (1ST PRIZE)',
      diamonds: '1,900+ Diamonds',
      valueString: '1,250 BDT',
      color: 'from-amber-400 via-yellow-500 to-orange-500',
      glowColor: 'rgba(250, 204, 21, 0.4)',
      bgGradient: 'from-yellow-600 via-amber-500 to-red-600',
      tagline: 'Winner takes it all! A premium Monthly Membership Topup credited directly in game.',
      badge: '🏆 CHAMPION LOOT',
    },
    {
      rank: 2,
      title: 'Weekly Membership 💎',
      bengaliTitle: 'দ্বিতীয় পুরস্কার (2ND PRIZE)',
      diamonds: '450+ Diamonds',
      valueString: '450 BDT',
      color: 'from-zinc-300 via-zinc-400 to-slate-500',
      glowColor: 'rgba(212, 212, 216, 0.3)',
      bgGradient: 'from-slate-600 via-zinc-500 to-stone-500',
      tagline: 'Runners up receive an amazing Weekly Membership loaded with daily logging rewards.',
      badge: '🥈 ELITE REWARD',
    },
    {
      rank: 3,
      title: 'Daily Special 💎',
      bengaliTitle: 'তৃতীয় পুরস্কার (3RD PRIZE)',
      diamonds: '100+ Diamonds',
      valueString: '150 BDT',
      color: 'from-amber-700 via-amber-800 to-stone-800',
      glowColor: 'rgba(180, 83, 9, 0.2)',
      bgGradient: 'from-amber-800 via-amber-900 to-stone-900',
      tagline: 'Secure third place to lock in a Daily Membership/Diamond Airdrop pack.',
      badge: '🥉 CHIP REWARD',
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-zinc-900 relative font-sans overflow-x-hidden select-none pb-28 selection:bg-game-red selection:text-white gaming-grid">
      {/* Atmospheric Ember Flow Particle Background */}
      <FireParticles />

      {/* Extreme Neon Red Glow Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-red-500/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-red-500/5 rounded-full filter blur-[180px] pointer-events-none" />

      {/* Highly Polished Prominent Header Banner */}
      <header className="relative z-30 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-xl py-4 sm:py-6 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-row items-center justify-center gap-4 sm:gap-6">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="relative group cursor-pointer shrink-0"
          >
            {/* Immersive Red Pulsating Halo Behind Logo */}
            <div className="absolute -inset-4 bg-game-red/10 rounded-full filter blur-lg group-hover:bg-game-red/20 transition-all duration-300" />
            <img 
              src="https://i.postimg.cc/hvry2CGs/Logo1.png" 
              alt="DH FreeFire Tournament Logo" 
              className="w-16 h-16 sm:w-24 sm:h-24 object-contain relative z-10 transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_4px_10px_rgba(234,29,44,0.15)]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="space-y-1 text-left">
            <h1 className="font-display font-black text-xl sm:text-3xl md:text-4xl italic tracking-tighter uppercase leading-none">
              <span className="text-zinc-900">DH FreeFire</span>{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-game-red to-red-500">Tournament</span>
            </h1>
            <p className="text-[9px] sm:text-[10px] font-mono tracking-[0.25em] font-extrabold text-zinc-400 uppercase flex items-center gap-1.5 mt-1">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-game-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-game-red"></span>
              </span>
              SEASON RECRUITMENT LIVE
            </p>
          </div>
        </div>
      </header>

      {/* Main app block with Framer Motion slide-fade views */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-25">
        
        <AnimatePresence mode="wait">
          {/* TAB: HOME */}
          {activeTab === 'home' && (
            <motion.div
              key="tab-home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="w-full flex flex-col justify-center bg-transparent py-4"
            >
              <div className="w-full mb-8 text-center space-y-2">
                <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-game-red bg-red-50 border border-red-200 px-3 py-1 uppercase rounded-md inline-block shadow-xs">
                  📢 LIVE ARENA UPDATES
                </span>
                <h1 className="font-display font-black text-2xl sm:text-4xl uppercase tracking-tighter italic text-zinc-900">
                  DH ESPORTS HUB
                </h1>
              </div>

              <HomeSlider />

              {/* Tournament Promo Banner Photo */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="mt-12 max-w-4xl mx-auto w-full"
              >
                <div className="relative group overflow-hidden border border-zinc-200 rounded-3xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                  {/* Atmospheric neon glowing backing border */}
                  <div className="absolute -inset-2 bg-gradient-to-r from-red-650 to-orange-650 opacity-5 blur-xl group-hover:opacity-10 transition-all duration-500" />
                  
                  <img 
                    src="https://i.postimg.cc/MH2H9DLj/Post1.png" 
                    alt="DH Free Fire Tournament Poster" 
                    className="w-full h-auto object-cover relative z-10 select-none pointer-events-none transition-transform duration-500 group-hover:scale-[1.01]"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>

              {/* Official Free Fire Tournament Rules & Guidelines */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="mt-12 max-w-4xl mx-auto w-full space-y-8"
              >
                {/* Rules Section Title Accent */}
                <div className="text-center space-y-2">
                  <span className="text-[10px] font-mono tracking-[0.3em] font-black text-game-red bg-red-50 border border-red-200 px-3 py-1 rounded-md uppercase inline-block">
                    📝 OFFICIAL RULEBOOK
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-display font-black text-zinc-900 uppercase tracking-tight italic">
                    টুর্নামেন্ট নিয়ম এবং নির্দেশাবলী
                  </h2>
                  <p className="text-xs text-zinc-500 max-w-md mx-auto font-sans">
                    টুর্নামেন্টটি ফেয়ারপ্লে এবং নিয়মতান্ত্রিকভাবে পরিচালনার জন্য অংশ গ্রহণকারী সকল প্লেয়ারদের নিচের নিয়মগুলো কঠোরভাবে মেনে চলতে হবে।
                  </p>
                </div>

                {/* Elegant Bento Grid of Rules */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* RULE 1 */}
                  <div className="bg-white border border-zinc-200 rounded-2xl p-6 relative overflow-hidden group shadow-xs">
                    <div className="absolute top-0 left-0 w-1 h-full bg-game-red rounded-l-2xl" />
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-game-red shrink-0">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-bold font-display text-zinc-900 tracking-widest uppercase">
                          ১. ডিভাইস ও নেটওয়ার্ক (MOBILE ONLY)
                        </h3>
                        <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                          শুধুমাত্র মোবাইল ফোন বা ট্যাবলেট ব্যবহার করে টুর্নামেন্ট খেলতে হবে। যেকোনো প্রকার পিসি (Emulator), ম্যাক্রো, অথবা এক্সটার্নাল ট্রিগার বা থার্ড-পার্টি ডিভাইস কোঅর্ডিনেশন সম্পূর্ণ নিষিদ্ধ। নিজের গেম পারফরম্যান্স ও নেটওয়ার্ক স্পিডের সম্পূর্ণ গ্যারান্টি নিজেকেই নিশ্চিত করতে হবে।
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* RULE 2 */}
                  <div className="bg-white border border-zinc-200 rounded-2xl p-6 relative overflow-hidden group shadow-xs">
                    <div className="absolute top-0 left-0 w-1 h-full bg-game-red rounded-l-2xl" />
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-game-red shrink-0">
                        <ShieldAlert className="w-5 h-5 text-game-red" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-bold font-display text-zinc-900 tracking-widest uppercase">
                          ২. হ্যাক ও স্ক্রিপ্ট নিষিদ্ধকরণ (NO CHEATING)
                        </h3>
                        <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                          যেকোনো প্রকার অমীমাংসিত হ্যাক, এন্টেনা, নো রিকয়েল, হাই জাম্প ও স্ক্রিপ্ট মডিউলেটেড কাস্টম এআই ফাইল সম্পূর্ণ নিষিদ্ধ। যদি কোনো টিমের কারো ওপর সন্দেহ লক্ষ্য করা হয়, তবে মডারেটর তাৎক্ষণিক লাইভ হ্যান্ডক্যাম ভিডিও বা স্ক্রিন রেকর্ডিং চাইতে পারবেন। প্রমাণিত হলে টিম ডিসকোয়ালিফাই নিশ্চিত।
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* RULE 3 */}
                  <div className="bg-white border border-zinc-200 rounded-2xl p-6 relative overflow-hidden group shadow-xs">
                    <div className="absolute top-0 left-0 w-1 h-full bg-game-red rounded-l-2xl" />
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-game-red shrink-0">
                        <Clock className="w-5 h-5 text-game-red" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-bold font-display text-zinc-900 tracking-widest uppercase">
                          ৩. কাস্টম টাইমিং ও রুম রিপোর্টিং
                        </h3>
                        <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                          কাস্টম ম্যাচ শুরুর ঠিক ১৫ মিনিট পূর্বে প্রতিটি রেজিস্টার্ড প্লেয়ারের দেয়া হোয়াটসঅ্যাপ নম্বরে কাস্টম রুম আইডি (ID) এবং পাসওয়ার্ড (Password) পাঠানো হবে। টাইমিং অত্যন্ত সূক্ষ্ম, নির্ধারিত সময়ের পর আর কোন প্লেয়ারকে ব্যাকআপ বা কাস্টমে ঢোকানো হবে না।
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* RULE 4 */}
                  <div className="bg-white border border-zinc-200 rounded-2xl p-6 relative overflow-hidden group shadow-xs">
                    <div className="absolute top-0 left-0 w-1 h-full bg-game-red rounded-l-2xl" />
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-game-red shrink-0">
                        <ShieldAlert className="w-5 h-5 text-game-red" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-sm font-bold font-display text-zinc-900 tracking-widest uppercase">
                          ৪. নো টিম-আপ পলিসি (NO TEAM-UP BAN)
                        </h3>
                        <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                          যেহেতু এটি সোলো টুর্নামেন্ট, তাই যেকোনো প্লেয়ার ম্যাচে অন্য কারো সাথে টিম-আপ করলে বা ফ্রেন্ডলি অ্যাক্ট দেখালে স্পেক্টেটর টিম দ্বারা সনাক্ত করে তাকে সাথে সাথে গেম থেকে কিক করা হবে এবং চিরতরে আইডি ব্যান করা হবে।
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Strict Red Warning Message Accordion / Bar */}
                <div className="border border-red-200 bg-red-50 p-5 rounded-2xl flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left shadow-xs">
                  <div className="p-3 bg-red-100 text-game-red rounded-full">
                    <Zap className="w-6 h-6 animate-bounce" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black font-display text-zinc-900 uppercase tracking-wider">
                      গুরুত্বপূর্ণ নির্দেশনা (CRITICAL POLICY NOTICE):
                    </h4>
                    <p className="text-xs text-zinc-650 font-sans leading-relaxed mt-1">
                      যদি কোনো দল টুর্নামেন্ট চলাকালীন সময়ে নোংরা ও আপত্তিকর গালিগালাজ বা বিরূপ মন্তব্য করে, তবে তাকে সাথে সাথে ম্যাচ এবং আমাদের প্ল্যাটফর্ম থেকে বহিষ্কার করা হবে। সুন্দর ও সুষ্ঠু গেমিং পরিবেশ বজায় রাখতে সাহায্য করুন।
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* TAB: TOURNAMENT */}
          {activeTab === 'tournament' && (
            <motion.div
              key="tab-tournament"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12 max-w-5xl mx-auto w-full py-4"
            >
              {/* Header section in Bangla */}
              <div className="text-center space-y-4 max-w-3xl mx-auto">
                <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-game-red bg-red-50 border border-red-200 px-3 py-1 uppercase inline-block rounded-md shadow-xs">
                  🏆 TOURNAMENT OVERVIEW
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-black text-zinc-900 uppercase tracking-tight italic">
                  DH ফ্রী ফায়ার চ্যাম্পিয়নশিপ
                </h2>
                <p className="text-xs sm:text-sm text-zinc-650 font-sans leading-relaxed">
                  আমাদের এই টুর্নামেন্টটি বাংলাদেশের সেরা এবং প্রতিভাবান ফ্রী ফায়ার গেমারদের একক দক্ষতা প্রদর্শনের জন্য একটি নির্ভরযোগ্য প্ল্যাটফর্ম। এখানে প্রতিটি প্লেয়ার এককভাবে (Solo) অংশ নিয়ে পুরো দেশের সেরা গেমারদের সাথে লড়াই করতে পারবেন। সম্পূর্ণ হ্যাকার-মুক্ত ও শতভাগ ফেয়ার-প্লে গ্যারান্টির সাথে প্রতিটি ম্যাচ লাইভ স্ট্রিম করা হবে। আপনি কি আপনার একক সেরা লড়াইটি করতে প্রস্তুত?
                </p>
              </div>

              {/* Entry Fee Highlight Card */}
              <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-game-red/5 rounded-full filter blur-xl pointer-events-none" />
                <div className="flex items-center gap-4 text-left p-0 bg-transparent">
                  <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-game-red shrink-0">
                    <Flame className="w-8 h-8 text-game-red" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono tracking-widest font-black text-game-red uppercase block">
                      SECURE YOUR SLOT NOW
                    </span>
                    <h3 className="text-lg sm:text-2xl font-display font-black text-zinc-900 italic uppercase tracking-tight">
                      সোলো এন্ট্রি টিকেট (Solo Entry)
                    </h3>
                    <p className="text-xs text-zinc-500 font-sans">
                      এই টুর্নামেন্টে শুধুমাত্র ১ জন সিঙ্গেল প্লেয়ার অংশ নিতে পারবে। কোনো প্রকার দল বা স্কোয়াড অ্যালাউড নয়।
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center md:items-end justify-center shrink-0 border-t md:border-t-0 md:border-l border-zinc-100 pt-4 md:pt-0 md:pl-8 space-y-2 w-full md:w-auto">
                  <span className="text-[10px] font-mono text-zinc-400 tracking-wider block">ENTRY FEE</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold font-display text-game-red tracking-widest">৳৩০০</span>
                    <span className="text-xs text-zinc-550 font-sans">BDT মাত্র</span>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('registration');
                      setRegSubTab('form');
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 bg-game-red hover:bg-red-700 text-white font-display font-black text-xs tracking-wider uppercase transition-all duration-200 shadow-[0_4px_15px_rgba(234,29,44,0.2)] rounded-xl cursor-pointer"
                  >
                    রেজিস্টার করুন ⚔️
                  </button>
                </div>
              </div>

              {/* Strict No-Teamup Warning Bar */}
              <div className="border-2 border-red-200 bg-red-50 p-6 rounded-3xl flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left relative overflow-hidden shadow-xs">
                <div className="absolute top-0 left-0 w-2 h-full bg-game-red" />
                <div className="p-3.5 bg-red-100 text-game-red rounded-2xl shrink-0">
                  <ShieldAlert className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm sm:text-base font-black font-display uppercase tracking-wider italic flex items-center justify-center sm:justify-start gap-2 text-game-red">
                    ❌ কঠোর টিম-আপ নিষেধাজ্ঞা (STRICT ZERO TEAM-UP POLICY)
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-750 font-sans font-medium leading-relaxed">
                    ম্যাচ চলাকালীন সময়ে যদি কোনো প্লেয়ার অন্যের সাথে <span className="text-game-red font-bold underline">টিম-আপ (Team-up)</span> করে খেলেন বা একে অপরকে সাহায্য করেন, তবে স্পেক্টেটর টিম লাইভ পর্যবেক্ষণ করে তাকে <span className="text-game-red font-bold decoration-wavy">সাথে সাথে ম্যাচ থেকে কিক করবে এবং চিরতরে টুর্নামেন্ট থেকে নিষিদ্ধ বা ব্যান (Ban)</span> করা হবে। কোনো ওজুহাত গ্রহণ করা হবে না।
                  </p>
                </div>
              </div>

              {/* 3 Prize Cards Group */}
              <div className="space-y-6">
                <div className="text-center">
                  <span className="text-[10px] font-mono tracking-widest text-zinc-400 block uppercase">OFFICIAL PRIZE DISTRIBUTION</span>
                  <h3 className="text-lg sm:text-xl font-display font-black text-zinc-900 uppercase italic tracking-tight mt-1">
                    বিজয়ীদের আকর্ষণীয় পুরস্কারসমূহ
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Card 1: 1st Place */}
                  <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden group hover:border-game-red/40 transition-all duration-300 flex flex-col justify-between shadow-xs">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                      {/* Real User-Provided design image for 1st Prize */}
                      <img 
                        src="https://i.postimg.cc/rsL3n0Nc/1st-Prize.jpg" 
                        alt="1st Prize" 
                        className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none" />
                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md border border-amber-200/60 text-amber-600 shadow-xs font-mono text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                        🥇 CHAMPION
                      </div>
                    </div>
                    <div className="p-6 space-y-4 text-left">
                      <div className="space-y-1">
                        <h4 className="text-base sm:text-lg font-display font-black text-zinc-900 italic uppercase tracking-wide">
                          ১ম স্থান (চ্যাম্পিয়ন)
                        </h4>
                        <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                          চ্যাম্পিয়ন স্কোয়াডের সকল সদস্যদের জন্য থাকছে রাজকীয় ইন-গেম ডায়মন্ড মেম্বারশিপ টপ-আপ প্রাইজ এবং অফিশিয়াল উইনার্স মেডেল।
                        </p>
                      </div>
                      <div className="pt-3 border-t border-zinc-100 flex justify-between items-center">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase">PRIZE POOL</span>
                        <span className="text-sm font-bold font-display text-amber-600 animate-pulse">Monthly VIP Membership</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: 2nd Place */}
                  <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden group hover:border-game-red/40 transition-all duration-300 flex flex-col justify-between shadow-xs">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                      {/* Real User-Provided design image for 2nd Prize */}
                      <img 
                        src="https://i.postimg.cc/rsL3n0N8/2nd-Prize.jpg" 
                        alt="2nd Prize" 
                        className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none" />
                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md border border-slate-200/60 text-slate-600 shadow-xs font-mono text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                        🥈 RUNNER-UP
                      </div>
                    </div>
                    <div className="p-6 space-y-4 text-left">
                      <div className="space-y-1">
                        <h4 className="text-base sm:text-lg font-display font-black text-zinc-900 italic uppercase tracking-wide">
                          ২য় স্থান (রানার-আপ)
                        </h4>
                        <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                          রানার-আপ দলের জন্য থাকছে চমৎকার ইন-গেম উইকলী মেম্বারশিপ পুরষ্কার এবং বিশেষ সার্টিফিকেট।
                        </p>
                      </div>
                      <div className="pt-3 border-t border-zinc-100 flex justify-between items-center">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase">PRIZE POOL</span>
                        <span className="text-sm font-bold font-display text-slate-600">Weekly VIP Membership</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: 3rd Place */}
                  <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden group hover:border-game-red/40 transition-all duration-300 flex flex-col justify-between shadow-xs">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                      {/* Real User-Provided design image for 3rd Prize */}
                      <img 
                        src="https://i.postimg.cc/c4cyzmzB/3rd-Prize.jpg" 
                        alt="3rd Prize" 
                        className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none" />
                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md border border-orange-200/60 text-orange-600 shadow-xs font-mono text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                        🥉 3RD PLACE
                      </div>
                    </div>
                    <div className="p-6 space-y-4 text-left">
                      <div className="space-y-1">
                        <h4 className="text-base sm:text-lg font-display font-black text-zinc-900 italic uppercase tracking-wide">
                          ৩য় স্থান (৩য় প্লেস)
                        </h4>
                        <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                          ৩য় স্থান অর্জনকারী স্কোয়াডের জন্য থাকবে ডায়মন্ড এয়ারড্রপ প্যাক এবং মেম্বারশিপ টপআপ ব্যাকআপ সাপোর্ট।
                        </p>
                      </div>
                      <div className="pt-3 border-t border-zinc-100 flex justify-between items-center">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase">PRIZE POOL</span>
                        <span className="text-sm font-bold font-display text-orange-600">Airdrop Pack Top-up</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB: REGISTRATION */}
          {activeTab === 'registration' && (
            <motion.div
              key="tab-registration"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8 max-w-4xl mx-auto w-full py-4"
            >
              {/* Registration Sub-Tab Selectors */}
              <div className="flex bg-white/85 p-1.5 rounded-2xl border border-zinc-200 max-w-md mx-auto relative z-20 shadow-xs">
                <button
                  type="button"
                  onClick={() => setRegSubTab('form')}
                  className={`flex-1 py-3 rounded-xl text-xs sm:text-sm font-bold font-display tracking-widest uppercase transition-all duration-200 cursor-pointer ${
                    regSubTab === 'form'
                      ? 'bg-gradient-to-r from-game-red to-red-700 text-white shadow-lg shadow-game-red/20'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  📝 রেজিস্ট্রেশন ফরম
                </button>
                <button
                  type="button"
                  onClick={() => setRegSubTab('tickets')}
                  className={`flex-1 py-3 rounded-xl text-xs sm:text-sm font-bold font-display tracking-widest uppercase transition-all duration-200 cursor-pointer relative ${
                    regSubTab === 'tickets'
                      ? 'bg-gradient-to-r from-game-red to-red-700 text-white shadow-lg shadow-game-red/20'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  🎟️ আমার টিকিটস
                  {registrations.length > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-game-red text-white text-[10px] w-5.5 h-5.5 rounded-full flex items-center justify-center font-bold border-2 border-white animate-pulse">
                      {registrations.length}
                    </span>
                  )}
                </button>
              </div>

              <AnimatePresence mode="wait">
                {regSubTab === 'form' ? (
                  <motion.div
                    key="reg-form"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <RegistrationForm 
                      onSuccess={handleRegistrationSuccess} 
                      adminWhatsApp={adminWhatsApp} 
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="reg-tickets"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MyTickets 
                      registrations={registrations} 
                      onDeleteTicket={handleDeleteTicket} 
                      adminWhatsApp={adminWhatsApp} 
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* TAB: HELP */}
          {activeTab === 'help' && (
            <motion.div
              key="tab-help"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl mx-auto px-4 py-6 sm:py-10 space-y-8 relative z-10"
            >
              {/* Header and Brand Circle Header */}
              <div className="text-center space-y-4">
                {/* Perfect visual large corporate profile size circle frame for logo */}
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 mx-auto">
                  {/* Glowing custom light halo behind logo */}
                  <div className="absolute inset-0 rounded-full bg-game-red/10 filter blur-2xl animate-pulse" />
                  <div className="relative w-full h-full rounded-full border border-zinc-200 bg-white p-1.5 flex items-center justify-center overflow-hidden shadow-xs">
                    <img 
                      src="https://i.postimg.cc/hvry2CGs/Logo1.png" 
                      alt="DH Tournament Logo" 
                      className="w-[96%] h-[96%] scale-120 object-contain filter drop-shadow-[0_0_10px_rgba(234,29,44,0.15)]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <h1 className="font-display font-black text-xl sm:text-2xl tracking-wider text-zinc-900 uppercase">
                    DH FreeFire tournament Community
                  </h1>
                  <p className="text-zinc-400 font-mono text-[10px] tracking-[0.2em] uppercase">
                    Official Support & Connect Desk
                  </p>
                </div>
              </div>

              {/* Quick Connect & Emergency Support Row */}
              <div className="bg-white border border-zinc-200 rounded-3xl p-5 sm:p-6 text-center space-y-4 relative overflow-hidden shadow-xs">
                {/* Cyber accent line */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-game-red to-transparent" />
                
                <div className="space-y-1">
                  <h3 className="text-xs sm:text-sm font-display font-black text-game-red tracking-wider uppercase flex items-center justify-center gap-1.5">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-game-red animate-ping" />
                    জরুরি প্রয়োজনে
                  </h3>
                  <p className="text-zinc-650 font-sans text-xs">
                    যেকোনো পেমেন্ট সমস্যা বা তথ্যের ভেরিফিকেশনের জন্য সরাসরি নিচে যেকোনো একটি মাধ্যমে যোগাযোগ করুন
                  </p>
                </div>

                {/* 3 action items in single line */}
                <div className="flex justify-center items-center gap-4 sm:gap-6 pt-2">
                  <a
                    href="tel:01306125725"
                    className="group flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-all cursor-pointer w-20"
                    title="Call Support Desk"
                  >
                    <div className="w-10 h-10 rounded-full bg-game-red/10 border border-game-red/20 flex items-center justify-center text-game-red group-hover:bg-game-red group-hover:text-white transition-all duration-300">
                      <Phone className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] text-zinc-600 font-display font-bold uppercase tracking-wider group-hover:text-zinc-900 transition-colors">Dial</span>
                  </a>

                  <a
                    href="https://wa.me/8801306125725"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-all cursor-pointer w-20"
                    title="WhatsApp Direct Hotline"
                  >
                    <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-600 group-hover:bg-green-500 group-hover:text-white transition-all duration-300">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] text-zinc-600 font-display font-bold uppercase tracking-wider group-hover:text-zinc-900 transition-colors">WhatsApp</span>
                  </a>

                  <a
                    href="mailto:supportbox.web@gmail.com"
                    className="group flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-all cursor-pointer w-20"
                    title="Email Support"
                  >
                    <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] text-zinc-600 font-display font-bold uppercase tracking-wider group-hover:text-zinc-900 transition-colors">Email</span>
                  </a>
                </div>
              </div>

              {/* Cards Grid: WhatsApp & YouTube details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* CARD 1: WhatsApp Community */}
                <div className="bg-white border border-zinc-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4 relative overflow-hidden shadow-xs">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 filter blur-2xl rounded-full" />
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-green-600">
                      <MessageCircle className="w-5 h-5 shrink-0" />
                      <h3 className="font-display font-black text-sm uppercase tracking-wider text-green-600">
                        WhatsApp Community
                      </h3>
                    </div>
                    <p className="font-sans text-xs text-zinc-650 leading-relaxed">
                      আমাদের অফিশিয়াল হোয়াটসঅ্যাপ গ্রুপে যুক্ত হয়ে অন্যান্য ট্যালেন্টেড গেমারদের সাথে আড্ডা দিন, ম্যাচের আইডি ও পাসওয়ার্ড এবং লাইভ টুর্নামেন্ট নোটিফিকেশন পান একদম সঠিক সময়ে সবার আগে!
                    </p>
                  </div>

                  <div className="pt-2">
                    <a
                      href="https://chat.whatsapp.com/IgmWoWyEu1fF4E5OobYLiP?s=cl&p=a&ilr=4"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3 px-4 bg-green-600 hover:bg-green-500 text-white font-display font-black text-[11px] tracking-widest uppercase rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(34,197,94,0.15)] hover:shadow-[0_4px_20px_rgba(34,197,94,0.3)]"
                    >
                      <span>Join WhatsApp Group</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* CARD 2: YouTube Channel */}
                <div className="bg-white border border-zinc-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4 relative overflow-hidden shadow-xs">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 filter blur-2xl rounded-full" />
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-game-red">
                      <Youtube className="w-5 h-5 shrink-0" />
                      <h3 className="font-display font-black text-sm uppercase tracking-wider text-game-red">
                        YouTube Channel
                      </h3>
                    </div>
                    <p className="font-sans text-xs text-zinc-650 leading-relaxed">
                      আমাদের অফিশিয়াল ইউটিউব চ্যানেলে চোখ রাখুন টুর্নামেন্টের জমজমাট লাইভ স্ট্রিম, টুর্নামেন্টের হাইলাইটস এবং সকল গেমিং আপডেট সবচেয়ে সেরা কোয়ালিটিতে উপভোগ করতে!
                    </p>
                  </div>

                  <div className="pt-2">
                    <a
                      href="https://www.youtube.com/@dh.ff.2026"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3 px-4 bg-game-red hover:bg-red-700 text-white font-display font-black text-[11px] tracking-widest uppercase rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 shadow-[0_4px_15px_rgba(234,29,44,0.15)] hover:shadow-[0_4px_20px_rgba(234,29,44,0.3)]"
                    >
                      <span>Subscribe YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>

              {/* Bottom Creator & Copyright Footer */}
              <div className="text-center pt-4 space-y-1">
                <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
                  © 2026 DH TOURNAMENT. ALL RIGHTS RESERVED.
                </p>
                <p className="text-[10px] font-mono text-zinc-550 uppercase tracking-widest">
                  This website was created by{' '}
                  <a 
                    href="https://www.facebook.com/share/1HKSuy7B5U/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-game-red hover:text-red-400 font-bold underline transition-colors"
                  >
                    Somrat Molla
                  </a>
                </p>
                <p className="text-[10px] font-sans font-semibold text-red-400 tracking-wide mt-0.5">
                  Junior Web Developer & UI/UX Designer
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Floating Glass Bottom Navigation Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-lg z-50">
        <div className="bg-white/60 border border-white/60 backdrop-blur-xl rounded-2xl p-2 flex justify-around items-center shadow-[0_20px_50px_rgba(0,0,0,0.08),inset_0_1px_2px_rgba(255,255,255,0.9)]">
          {[
            { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
            { id: 'tournament', label: 'Tournament', icon: <Trophy className="w-5 h-5" /> },
            { id: 'registration', label: 'Registration', icon: <UserCheck className="w-5 h-5" /> },
            { id: 'help', label: 'Help', icon: <HelpCircle className="w-5 h-5" /> },
          ].map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id as any);
                  // Keep sub-tab at form when switching from other places
                  if (item.id === 'registration') {
                    setRegSubTab('form');
                  }
                }}
                className={`py-2 px-3 sm:px-4 rounded-xl flex flex-col items-center gap-1 transition-all duration-300 relative cursor-pointer ${
                  isActive ? 'text-game-red' : 'text-zinc-500 hover:text-zinc-950'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeGlowTab"
                    className="absolute inset-0 bg-red-50 border border-game-red/20 rounded-xl -z-10 shadow-[0_4px_12px_rgba(234,29,44,0.06),inset_0_1px_1px_rgba(255,255,255,1)]"
                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                  />
                )}
                {item.icon}
                <span className="text-[9px] font-mono uppercase font-black tracking-wider">
                  {item.label}
                </span>

                {/* Tickets alert dot inside floating glass bar */}
                {item.id === 'registration' && registrations.length > 0 && (
                  <span className="absolute top-1.5 right-3.5 w-1.5 h-1.5 rounded-full bg-game-red shadow-[0_0_6px_rgba(234,29,44,0.8)]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}


