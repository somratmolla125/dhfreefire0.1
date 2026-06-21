import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Swords, User, Send, Smartphone, Hash, ShieldCheck, QrCode, CheckCircle2, Copy, Check, Sparkles, Clock, AlertTriangle, Camera } from 'lucide-react';
import { Registration } from '../types';

interface RegistrationFormProps {
  onSuccess: (registration: Registration) => void;
  adminWhatsApp: string;
}

export default function RegistrationForm({ onSuccess, adminWhatsApp }: RegistrationFormProps) {
  const [ign, setIgn] = useState('');
  const [uid, setUid] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [gameMode, setGameMode] = useState('Classic Battle Royale - Bermuda');
  
  // Payment states requested by user
  const [paymentMethod, setPaymentMethod] = useState<'bKash' | 'Nagad' | 'Rocket'>('bKash');
  const [senderNumber, setSenderNumber] = useState('');
  const [trxId, setTrxId] = useState('');

  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Success Confirmation Popup States
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [registeredTicket, setRegisteredTicket] = useState<Registration | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText('+8801306125725');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    if (registeredTicket) {
      onSuccess(registeredTicket);
      // Reset inputs after visual popup close
      setIgn('');
      setUid('');
      setWhatsapp('');
      setSenderNumber('');
      setTrxId('');
      setRegisteredTicket(null);
    }
  };

  const validateForm = () => {
    setError('');

    if (!ign.trim()) return 'Player In-Game Name (IGN) is required (প্লেয়ার এর নাম আবশ্যক)।';
    if (!uid.trim() || !/^\d{8,12}$/.test(uid.trim())) return 'Valid Free Fire UID (8 to 12 digits) is required (৮-১২ সংখ্যার সঠিক ফ্রি ফায়ার আইডি দিন)।';
    if (!whatsapp.trim()) return 'Contact/WhatsApp number is required (যোগাযোগের জন্য হোয়াটসঅ্যাপ নম্বর দিন)।';
    if (!senderNumber.trim() || !/^\d{10,15}$/.test(senderNumber.trim())) {
      return 'Please enter a valid Sender Number (টাকা পাঠানোর সঠিক নম্বরটি দিন)।';
    }
    if (!trxId.trim() || trxId.trim().length < 4) {
      return 'Please enter a valid Transaction ID / Trx ID (সঠিক ট্রানজেকশন আইডি দিন)।';
    }

    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      document.getElementById('reg-error-view')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setLoading(true);

    // Create unique registration ticket
    setTimeout(() => {
      try {
        const ticketCode = `DH-FF-${Math.floor(100000 + Math.random() * 900000)}`;

        const newRegistration: Registration = {
          id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
          ticketCode,
          ign: ign.trim(),
          uid: uid.trim(),
          whatsapp: whatsapp.trim(),
          teamType: 'Solo',
          gameMode,
          registeredAt: new Date().toLocaleString(),
          status: 'Pending',
        };

        // Cache registration to localStorage
        const existingData = localStorage.getItem('dh_tournament_registrations');
        const list: Registration[] = existingData ? JSON.parse(existingData) : [];
        list.push(newRegistration);
        localStorage.setItem('dh_tournament_registrations', JSON.stringify(list));

        // Let parent state know but also trigger custom gorgeous visual popup Modal
        setRegisteredTicket(newRegistration);
        setShowSuccessModal(true);

        // Send email notification to supportbox.web@gmail.com securely using FormSubmit AJAX
        fetch('https://formsubmit.co/ajax/supportbox.web@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: `🏆 New DH FreeFire Solo Reg: [${ticketCode}] ${ign}`,
            'Registration Ticket': ticketCode,
            'Match Mode': gameMode,
            'Player Name (IGN)': ign,
            'Free Fire UID': uid,
            'WhatsApp Contact': whatsapp,
            'Payment Method': paymentMethod,
            'Sender Number/Wallet': senderNumber,
            'Transaction ID (Trx ID)': trxId,
            'Registration Date': newRegistration.registeredAt,
          })
        }).catch(err => {
          console.warn('Real-time notification pipeline fallback activation:', err);
        });

      } catch (err) {
        setError('Failed to process registration. Try again.');
      } finally {
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <motion.div
      id="registration-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ type: 'spring', stiffness: 80, damping: 15 }}
      className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-xs"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-game-red/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-800/5 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Cyberpunk corner brackets */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-game-red/20" />
      <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-game-red/20" />
      <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-game-red/20" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-game-red/20" />

      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold font-mono tracking-widest text-game-red bg-red-50 border border-red-100 mb-3 uppercase">
          ⚔️ SOLO REGISTRATIONS OPEN ⚔️
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-zinc-900 tracking-tight uppercase">
          সোলো প্লেয়ার রেজিস্ট্রেশন
        </h2>
        <p className="text-xs sm:text-sm text-zinc-550 mt-2 max-w-xl mx-auto font-sans leading-relaxed">
          নিচের ফর্মে সঠিক তথ্য দিয়ে টুর্নামেন্টে অংশ নিন। এখানে প্রতি ম্যাচেই <span className="text-game-red font-semibold">শুধুমাত্র ১ জন (Solo Entry)</span> অংশ নিতে পারবে। সাবমিট করার পর আপনার ভিআইপি সোলো এন্ট্রি টিকিট জেনারেট হবে।
        </p>
      </div>

      {/* Strict Team-Up Alert inside the Register Form */}
      <div className="border border-red-200 bg-red-55/65 p-4 rounded-2xl max-w-2xl mx-auto mb-8 flex items-start gap-3 text-left">
        <ShieldCheck className="w-5 h-5 text-game-red shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold font-display uppercase tracking-wider text-game-red">
            ⚠️ কঠোর টিম-আপ নিষেধাজ্ঞা সতর্কবার্তা:
          </h4>
          <p className="text-[11px] text-zinc-650 font-sans leading-relaxed">
            ম্যাচের মধ্যে অন্য কোন গেমারের সাথে টিম-আপ (Team-up) বা কপারেশনাল ফ্রেন্ডলি অ্যাক্ট করলে <span className="text-game-red font-bold underline">সাথে সাথে স্পেক্টেটর আইডি ব্যান (Ban)</span> এবং স্থায়ী বহিস্কার করা হবে।
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto relative z-20">
        
        {/* Error message slot */}
        <AnimatePresence>
          {error && (
            <motion.div
              id="reg-error-view"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 bg-red-50 border border-red-200 text-game-red rounded-xl text-xs sm:text-sm flex items-center gap-2 font-semibold"
            >
              <div className="w-2 h-2 bg-game-red rounded-full animate-ping shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global info section */}
        <div className="space-y-2 text-left">
          <label className="block text-xs font-bold font-display tracking-wider text-zinc-500 uppercase">
            SELECT MATCH MODE (ম্যাচ মোড)
          </label>
          <div className="relative">
            <select
              value={gameMode}
              onChange={(e) => setGameMode(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-800 focus:outline-none focus:border-game-red transition-all cursor-pointer shadow-xs"
            >
              <option value="Classic Battle Royale - Bermuda">Classic Bermuda Match 🏝️</option>
              <option value="Clash Squad Ranked Mode">Clash Squad (CS) Match 💥</option>
              <option value="Purgatory Assault Mode">Purgatory Match 🗻</option>
            </select>
          </div>
        </div>

        {/* Card 1: Player Information (প্লেয়ারের তথ্য) */}
        <div className="p-6 sm:p-8 bg-zinc-50/50 border border-zinc-200 rounded-2xl space-y-6">
          <div className="border-b border-zinc-200/60 pb-3 flex items-center gap-2">
            <span className="p-1.5 bg-red-50 text-game-red rounded-lg">
              <Swords className="w-4 h-4 text-game-red" />
            </span>
            <span className="text-sm font-black font-display text-zinc-900 tracking-widest uppercase">
              ১. প্লেয়ার ইনফরমেশন (Player Profile)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {/* Player Name */}
            <div className="space-y-2">
              <label className="block text-[11px] font-bold font-mono tracking-wider text-zinc-500 uppercase">
                PLAYER NAME * (নাম)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-zinc-400" />
                </div>
                <input
                  type="text"
                  placeholder="যেমন: DH_SraSok"
                  value={ign}
                  onChange={(e) => setIgn(e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-800 focus:outline-none focus:border-game-red placeholder-zinc-400 transition-all font-sans"
                  required
                />
              </div>
            </div>

            {/* FREE FIRE PLAYER UID */}
            <div className="space-y-2">
              <label className="block text-[11px] font-bold font-mono tracking-wider text-zinc-500 uppercase">
                FREE FIRE UID * (আইডি)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Hash className="h-4 w-4 text-zinc-400" />
                </div>
                <input
                  type="text"
                  placeholder="যেমন: 2384729103"
                  value={uid}
                  onChange={(e) => setUid(e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-800 focus:outline-none focus:border-game-red placeholder-zinc-400 transition-all font-mono"
                  required
                />
              </div>
            </div>
          </div>

          {/* Contact number (WhatsApp) */}
          <div className="space-y-2 text-left">
            <label className="block text-[11px] font-bold font-mono tracking-wider text-zinc-500 uppercase">
              CONTACT NUMBER * (হোয়াটসঅ্যাপ নম্বর)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Smartphone className="h-4 w-4 text-zinc-400" />
              </div>
              <input
                type="text"
                placeholder="যেমন: 01712345678"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-800 focus:outline-none focus:border-game-red placeholder-zinc-400 transition-all font-sans"
                required
              />
            </div>
          </div>
        </div>

        {/* Card 2: Payment Details (পেমেন্ট বিবরণ) */}
        <div className="p-6 sm:p-8 bg-zinc-50/50 border border-zinc-200 rounded-2xl space-y-6">
          <div className="border-b border-zinc-200/60 pb-3 flex items-center gap-2">
            <span className="p-1.5 bg-red-50 text-game-red rounded-lg">
              <QrCode className="w-4 h-4 text-game-red" />
            </span>
            <span className="text-sm font-black font-display text-zinc-900 tracking-widest uppercase">
              ২. সিকিউর পেমেন্ট গেটওয়ে (Secure Payment Info)
            </span>
          </div>

          {/* Quick Payment Info Instruction */}
          <div className="bg-white border border-zinc-200 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-left shadow-xs">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#d12053] bg-[#d12053]/5 border border-[#d12053]/20 px-2 py-0.5 rounded uppercase">
                Official Send Money Number
              </span>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <h4 className="text-base sm:text-lg font-black font-mono text-zinc-900 tracking-wider">
                  +8801306125725
                </h4>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`px-2.5 py-1 rounded-lg border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    copied 
                      ? 'bg-green-50 border-green-200 text-green-600 shadow-xs' 
                      : 'bg-zinc-50 w-auto border-zinc-200 text-zinc-500 hover:text-zinc-900 hover:border-zinc-300'
                  }`}
                  title="Copy Number"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-mono font-bold uppercase">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-mono font-bold uppercase">Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-zinc-500 font-sans mt-2.5">
                এই নম্বরে ৩০০ টাকা <span className="text-game-red font-semibold">Send Money</span> করে নিচে তথ্যগুলো পূরণ করুন।
              </p>
            </div>
            <div className="text-left sm:text-right">
              <span className="text-[10px] font-mono text-zinc-400 uppercase block">ENTRY FEE TO PAY</span>
              <span className="text-2xl font-black font-display text-game-red">৳৩০০ <span className="text-xs text-zinc-400 not-italic font-sans">Only</span></span>
            </div>
          </div>

          {/* Selection of Payment Methods */}
          <div className="space-y-3 text-left">
            <label className="block text-xs font-bold font-display tracking-wider text-zinc-500 uppercase">
              SELECT PAYMENT METHOD (পেমেন্ট মেথড সিলেক্ট করুন) *
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { 
                  id: 'bKash', 
                  name: 'bKash (বিকাশ)', 
                  image: 'https://i.postimg.cc/qq1RqNBT/bkash-logo-0.jpg', 
                  activeBorder: 'border-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.1)] ring-2 ring-pink-500/10' 
                },
                { 
                  id: 'Nagad', 
                  name: 'Nagad (নগদ)', 
                  image: 'https://i.postimg.cc/ZnwRnWY4/nagad-0.png', 
                  activeBorder: 'border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.1)] ring-2 ring-orange-500/10' 
                },
                { 
                  id: 'Rocket', 
                  name: 'Rocket (রকেট)', 
                  image: 'https://i.postimg.cc/GtX2t43b/images-(1).jpg', 
                  activeBorder: 'border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.1)] ring-2 ring-purple-500/10' 
                }
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id as any)}
                  className={`relative p-3 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group ${
                    paymentMethod === method.id 
                      ? `bg-white border-2 ${method.activeBorder}`
                      : 'border-zinc-200 bg-white/40 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50'
                  }`}
                >
                  {/* Uniform same-size picture container with white BG for perfect logo visibility */}
                  <div className="w-16 h-10 sm:w-20 sm:h-12 rounded-xl overflow-hidden bg-white flex items-center justify-center p-1 relative shadow-inner border border-zinc-100">
                    <img 
                      src={method.image} 
                      alt={method.name} 
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <span className="text-[10px] sm:text-xs font-black font-display uppercase tracking-wide block text-center">
                    {method.name}
                  </span>

                  {/* Active Green Tick Badge */}
                  {paymentMethod === method.id && (
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-green-500 ring-4 ring-green-500/10 shadow-xs" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {/* Sender Number */}
            <div className="space-y-2">
              <label className="block text-[11px] font-bold font-mono tracking-wider text-zinc-500 uppercase">
                SENDER NUMBER (টাকা পাঠানোর নম্বর) *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Smartphone className="h-4 w-4 text-zinc-400" />
                </div>
                <input
                  type="text"
                  placeholder="যেমন: 01712345678"
                  value={senderNumber}
                  onChange={(e) => setSenderNumber(e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-850 focus:outline-none focus:border-game-red placeholder-zinc-400 transition-all font-sans"
                  required
                />
              </div>
            </div>

            {/* Trx ID */}
            <div className="space-y-2">
              <label className="block text-[11px] font-bold font-mono tracking-wider text-zinc-500 uppercase">
                TRANSACTION ID (TRX ID) *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Hash className="h-4 w-4 text-zinc-400" />
                </div>
                <input
                  type="text"
                  placeholder="যেমন: 8N2K89X4"
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value)}
                  className="w-full bg-white border border-zinc-200 rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-850 focus:outline-none focus:border-game-red placeholder-zinc-400 transition-all font-mono"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Payment Warning Notice */}
        <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl space-y-3 text-left">
          <div className="flex items-center gap-2 text-amber-700 font-bold font-display text-xs sm:text-sm uppercase tracking-wider">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
            <span>খুবই গুরুত্বপূর্ণ পেমেন্ট নির্দেশাবলী (Action Required!)</span>
          </div>
          <div className="space-y-2.5 text-xs text-zinc-650 font-sans leading-relaxed">
            <div className="flex gap-2 items-start">
              <Camera className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
              <p>টাকা পাঠানোর পর ট্রানজেকশনের একটি <span className="text-zinc-900 font-semibold underline">অবশ্যই স্ক্রিনশট (Screenshot)</span> নিয়ে নিজের কাছে যত্ন সহকারে রাখুন।</p>
            </div>
            <div className="flex gap-2 items-start">
              <Clock className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
              <p>টাকা পাঠানোর <span className="text-amber-700 font-bold">২০ (20) মিনিটের মধ্যে</span> যদি কোনো কনফার্মেশন মেসেজ না পান, তবে বিলম্ব না করে নিচে দেওয়া নম্বরে যোগাযোগ করুন।</p>
            </div>
            <div className="pt-2 pl-6 border-t border-zinc-200 mt-2 flex flex-wrap items-center gap-2">
              <span className="text-zinc-500">হেল্পライン নম্বর:</span>
              <span className="text-zinc-950 font-bold font-mono text-xs bg-zinc-50 border border-zinc-200 px-2 py-1 rounded">
                01306125725
              </span>
              <span className="text-[10px] text-zinc-500">(কল বা হোয়াটসঅ্যাপ করতে পারেন)</span>
            </div>
          </div>
        </div>

        {/* Custom rules checkpoint */}
        <div className="bg-zinc-50 p-4 border border-zinc-200 rounded-xl text-xs text-zinc-600 space-y-2 text-left">
          <div className="flex items-center gap-1.5 text-game-accent font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0 text-game-red" />
            <span className="text-zinc-900">Registration Terms & Solo Match Guidelines (সোলো টুর্নামেন্ট শর্তাবলী)</span>
          </div>
          <ul className="list-disc list-inside space-y-1 pl-1">
            <li>এটি একটি সোলো টুর্নামেন্ট। শুধুমাত্র ১ জন অংশ নিতে পারবে।</li>
            <li className="text-game-red font-bold">ম্যাচে অন্যের সাথে টিম-আপ (Team-up) করা কঠোরভাবে নিষিদ্ধ, ধরা পড়লে সাথে সাথে ব্যান।</li>
            <li>হ্যাকার বা এমুলেটর বাইপাস প্লেয়ারদের টুর্নামেন্ট থেকে চিরতরে লাইভ ব্যান করা হবে।</li>
            <li>গেমের ক্যারেক্টার লেভেল অবশ্যই ৩০ এর বেশি হতে হবে।</li>
            <li>ম্যাচ শুরুর অন্তত ১৫ মিনিট পূর্বে কাস্টম রুমে জয়েন করতে হবে।</li>
          </ul>
        </div>

        {/* Submit action */}
        <div className="pt-4 space-y-4 text-center relative group">
          {/* Animated glow light background behind the button */}
          {!loading && (
            <div className="absolute -inset-1 bg-gradient-to-r from-game-red via-game-accent to-pink-500 rounded-2xl blur-md opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
          )}

          {/* Micro bubble/spark particles floating around the button edges */}
          {!loading && (
            <div className="absolute inset-0 pointer-events-none overflow-visible">
              {/* Particle 1 */}
              <motion.div
                className="absolute w-2 h-2 rounded-full bg-game-accent/60 shadow-[0_0_8px_#ff4343]"
                style={{ left: '10%', top: '-2px' }}
                animate={{
                  y: [-12, -2, -12],
                  scale: [0.8, 1.2, 0.8],
                  opacity: [0.4, 0.9, 0.4]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* Particle 2 */}
              <motion.div
                className="absolute w-1.5 h-1.5 rounded-full bg-game-red/70 shadow-[0_0_8px_#ea1d2c]"
                style={{ right: '15%', bottom: '-4px' }}
                animate={{
                  y: [10, 0, 10],
                  scale: [1, 0.7, 1],
                  opacity: [0.3, 0.8, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              />
              {/* Particle 3 */}
              <motion.div
                className="absolute w-2.5 h-2.5 rounded-full bg-pink-400/50 shadow-[0_0_8px_#f472b6]"
                style={{ left: '50%', top: '-6px' }}
                animate={{
                  y: [-8, 4, -8],
                  scale: [0.7, 1.1, 0.7],
                  opacity: [0.5, 0.95, 0.5]
                }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              />
              {/* Particle 4 */}
              <motion.div
                className="absolute w-2 h-2 rounded-full bg-white/80 shadow-[0_0_6px_#ffffff]"
                style={{ right: '8%', top: '25%' }}
                animate={{
                  x: [4, -8, 4],
                  scale: [0.9, 1.3, 0.9],
                  opacity: [0.4, 0.85, 0.4]
                }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              />
            </div>
          )}

          <p className="text-[11px] sm:text-xs text-zinc-500 flex items-center justify-center gap-2 font-sans tracking-wide bg-zinc-50 py-2 px-4 rounded-xl border border-zinc-200 w-fit mx-auto shadow-xs relative z-10">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-game-red shrink-0 animate-pulse" />
            দয়া করে তথ্যগুলো একবার যাচাই করে নিন (Please double-check your inputs)
          </p>

          {/* The neon-spinning-border wrapper */}
          <div className="relative p-[1.5px] rounded-2xl overflow-hidden bg-zinc-150 shadow-md">
            {/* Spinning Neon Gradient border */}
            {!loading && (
              <div 
                className="absolute inset-[-1000%] animate-spin bg-[conic-gradient(from_90deg_at_50%_50%,#fff_0%,#ea1d2c_25%,#ff4343_50%,#ea1d2c_75%,#fff_100%)] opacity-85"
                style={{ animationDuration: '3s' }}
              />
            )}
            
            <button
              id="btn-register-submit"
              type="submit"
              disabled={loading}
              className={`group/btn relative overflow-hidden w-full py-5 rounded-2xl font-display font-black tracking-[0.2em] text-base uppercase transition-all flex items-center justify-center gap-3 cursor-pointer shadow-inner relative z-10 ${
                loading
                  ? 'bg-zinc-200 text-zinc-400'
                  : 'bg-red-950 text-white hover:bg-red-900 border border-red-950'
              }`}
            >
              {/* Sliding white glare effect of Artistic Flair */}
              {!loading && (
                <div className="absolute inset-0 bg-white/10 skew-x-12 translate-x-full group-hover/btn:translate-x-[-150%] transition-transform duration-[800ms] pointer-events-none" />
              )}

              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-zinc-400" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>CONFIRMING REGISTRATION...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 relative z-10 fill-white/10 text-game-accent animate-pulse" />
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-white group-hover/btn:from-game-accent group-hover/btn:to-white transition-all duration-300">Registration Confirm</span>
                </>
              )}
            </button>
          </div>
        </div>

      </form>

      {/* Dynamic gamer-themed success modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Dark glass backdrop with blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleModalClose}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-lg bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 overflow-hidden shadow-xl text-center space-y-6 text-zinc-900"
            >
              {/* Cyber decoration lines */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-game-red" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-game-red" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-game-red" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-game-red" />

              {/* Glowing Particle effect behind Checkmark */}
              <div className="relative mx-auto w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center text-green-600">
                <div className="absolute inset-0 rounded-full bg-green-500/5 filter blur-xl animate-pulse" />
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-green-600 uppercase">
                  ✓ REGISTRATION COMPLETED
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold font-display text-zinc-900 tracking-tight uppercase">
                  রেজিস্ট্রেশন করার জন্য ধন্যবাদ!
                </h3>
              </div>

              {/* Core message box as requested by the user */}
              <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-left">
                <div className="flex gap-2.5 items-start">
                  <Clock className="w-5 h-5 text-game-red shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-zinc-650 font-sans leading-relaxed">
                    অনুগ্রহ করে কিছু সময় অপেক্ষা করুন। আমাদের সাপোর্ট টিম আপনার পেমেন্ট এবং তথ্য ভেরিফাই করে <span className="text-game-red font-semibold">আপনার নম্বরে কনফার্মেশন মেসেজ</span> পাঠিয়ে দেবে।
                  </p>
                </div>
              </div>

              {/* Summary of what they registered */}
              {registeredTicket && (
                <div className="grid grid-cols-2 gap-3 text-left bg-zinc-50 p-4 rounded-xl border border-zinc-200 font-sans text-xs">
                  <div>
                    <span className="text-zinc-500 text-[10px] font-mono block uppercase">Game ID (IGN)</span>
                    <span className="text-zinc-900 font-bold block truncate">{registeredTicket.ign}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 text-[10px] font-mono block uppercase">Free Fire UID</span>
                    <span className="text-zinc-900 font-mono font-semibold block">{registeredTicket.uid}</span>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-zinc-200 mt-1 flex justify-between items-center">
                    <div>
                      <span className="text-zinc-500 text-[10px] font-mono block uppercase">Temporary Ticket</span>
                      <span className="text-game-accent font-mono font-bold">{registeredTicket.ticketCode}</span>
                    </div>
                    <span className="inline-flex text-[9px] font-bold font-mono tracking-widest px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-600 uppercase">
                      PENDING VERIFICATION
                    </span>
                  </div>
                </div>
              )}

              {/* Close / confirm action */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleModalClose}
                  className="w-full bg-game-red hover:bg-red-700 text-white font-display font-black tracking-widest text-sm py-4 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(234,29,44,0.2)] hover:shadow-[0_4px_20px_rgba(234,29,44,0.35)] cursor-pointer flex items-center justify-center gap-2 uppercase group"
                >
                  <Sparkles className="w-4 h-4 text-white group-hover:rotate-12 transition-transform duration-300" />
                  <span>ঠিক আছে, টিকিট দেখুন</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
