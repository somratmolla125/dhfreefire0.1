import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Ticket, QrCode, Clipboard, ExternalLink, Calendar, Trash2, BadgeInfo, CheckCircle, Clock } from 'lucide-react';
import { Registration } from '../types';

interface MyTicketsProps {
  adminWhatsApp: string;
  registrations: Registration[];
  onDeleteTicket: (id: string) => void;
}

export default function MyTickets({ adminWhatsApp, registrations, onDeleteTicket }: MyTicketsProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load physical timer records from localStorage to survive page reloads
  const [verifications, setVerifications] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('dh_ticket_verifications');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const startVerification = (id: string) => {
    const endTime = Date.now() + 20 * 60 * 1000; // 20 minutes from now
    const updated = { ...verifications, [id]: endTime };
    setVerifications(updated);
    localStorage.setItem('dh_ticket_verifications', JSON.stringify(updated));
  };

  const getTimerText = (endTime: number) => {
    const diff = endTime - now;
    if (diff <= 0) return '00:00';
    const totalSeconds = Math.floor(diff / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const copyTicketCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(code);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getWhatsAppLink = (ticket: Registration) => {
    const isSolo = ticket.teamType === 'Solo';
    const identifier = isSolo ? `IGN: ${ticket.ign}` : `Team Name: ${ticket.teamName}`;
    const banglaMsg = `Assalamu Alaikum DH Admin, ami DH FreeFire Tournament-e register korechi.\n\n📌 *Ticket Code:* ${ticket.ticketCode}\n🎮 *Type:* ${ticket.teamType}\n⚔️ *Details:* ${identifier}\n📱 *WhatsApp:* ${ticket.whatsapp}\n\nAmr registration-ti verify korar request korchi. Dhonnobad!`;
    return `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(banglaMsg)}`;
  };

  if (registrations.length === 0) {
    return (
      <div className="bg-white border border-zinc-200 rounded-2xl p-8 text-center max-w-xl mx-auto shadow-xs">
        <div className="w-12 h-12 rounded-full bg-zinc-50 border border-zinc-100 flex items-center justify-center mx-auto mb-4">
          <Ticket className="w-6 h-6 text-zinc-400" />
        </div>
        <p className="text-zinc-600 text-xs sm:text-sm font-sans">
          কোনো একটিভ এন্ট্রি টিকিট পাওয়া যায়নি। নিচের ফর্ম ব্যবহার করে জয়েন করুন!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-2 justify-between mb-2">
        <h3 className="text-sm font-bold font-display tracking-widest text-game-red uppercase flex items-center gap-1.5">
          <QrCode className="w-4 h-4 text-game-red" />
          YOUR GENERATED MATCH PASS ({registrations.length})
        </h3>
        <span className="text-[10px] font-mono text-zinc-450 uppercase">
          Local Storage Synchronized
        </span>
      </div>

      <AnimatePresence mode="popLayout">
        {registrations.map((ticket) => (
          <motion.div
            key={ticket.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-xs relative"
          >
            {/* Glowing left edge for vip card look */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-game-red shadow-[0_0_10px_rgba(234,29,44,0.15)]" />

            {/* Simulated Ticket cutout holes */}
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-50 rounded-full border border-zinc-200 z-10" />

            <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-6 justify-between items-stretch">
              
              {/* Ticket details column */}
              <div className="flex-1 space-y-4 text-left">
                
                {/* Header status */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-black font-mono tracking-wider bg-zinc-100 text-zinc-600 border border-zinc-200">
                    {ticket.gameMode}
                  </span>
                  {(() => {
                    const endTime = verifications[ticket.id];
                    const isTimerCompleted = endTime && now >= endTime;
                    const displayStatus = isTimerCompleted ? 'Confirmed' : ticket.status;
                    const isPending = displayStatus === 'Pending';

                    return (
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold font-display tracking-widest uppercase flex items-center gap-1 border ${
                        isPending
                          ? 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse'
                          : 'bg-green-50 text-green-700 border-green-200 shadow-xs'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${isPending ? 'bg-amber-500' : 'bg-green-500 animate-pulse'}`} />
                        REG: {displayStatus}
                      </span>
                    );
                  })()}
                </div>

                {/* Team Name or IGN row */}
                <div>
                  <h4 className="text-lg sm:text-xl font-black font-display text-zinc-900 tracking-widest uppercase flex items-center gap-2">
                    {ticket.teamType === 'Solo' ? '🎖️ SOLO CHALLENGER' : `🛡️ ${ticket.teamName}`}
                  </h4>
                  <p className="text-zinc-500 text-[10px] sm:text-xs font-mono mt-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-game-red" />
                    Registered on: {ticket.registeredAt}
                  </p>
                </div>

                {/* Player roster names details */}
                <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-zinc-400 font-mono tracking-widest block text-[9px] uppercase">Roster IGN Names:</span>
                    <span className="font-sans font-medium text-zinc-800 truncate block mt-0.5">{ticket.ign}</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 font-mono tracking-widest block text-[9px] uppercase">Character ID (UID):</span>
                    <span className="font-mono text-game-red font-bold block mt-0.5">{ticket.uid}</span>
                  </div>
                </div>

              </div>

              {/* Simulated stub with Barcode & QA */}
              <div className="w-full md:w-48 border-t-2 md:border-t-0 md:border-l-2 border-dashed border-zinc-100 pt-6 md:pt-0 md:pl-6 flex flex-col items-center justify-between z-20">
                <div className="text-center w-full">
                  <span className="text-[10px] text-zinc-400 font-mono tracking-widest block uppercase">TICKET SECURE PASS</span>
                  
                  {/* Dynamic Glowing Ticket Code */}
                  <div className="mt-1 flex items-center justify-center gap-1">
                    <span className="text-base sm:text-lg font-black font-display text-zinc-900 tracking-widest">
                      {ticket.ticketCode}
                    </span>
                    <button
                      id={`btn-copy-${ticket.id}`}
                      onClick={() => copyTicketCode(ticket.ticketCode)}
                      className="p-1 text-zinc-450 hover:text-zinc-900 hover:bg-zinc-100 rounded-sm transition-colors cursor-pointer"
                      title="Copy Entry Code"
                    >
                      <Clipboard className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {copiedId === ticket.ticketCode && (
                    <span className="text-[9px] text-green-650 font-mono block mt-0.5 animate-pulse font-semibold">Copied to Clipboard!</span>
                  )}
                </div>

                {/* Simulated game ticket barcode lines */}
                <div className="my-3 flex items-center justify-center">
                  <div className="relative inline-flex flex-col items-center p-2.5 bg-zinc-50 border border-zinc-100 rounded-lg">
                    <QrCode className="w-14 h-14 text-zinc-900" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-50 p-0.5 rounded-sm">
                      <div className="w-3.5 h-3.5 bg-game-red rounded-xs" />
                    </div>
                  </div>
                </div>

                {/* Submits/Verification direct button */}
                <div className="w-full space-y-2 mt-2">
                  {(() => {
                    const endTime = verifications[ticket.id];
                    const isTimerActive = endTime && now < endTime;
                    const isTimerCompleted = endTime && now >= endTime;

                    if (isTimerCompleted) {
                      return (
                        <div className="w-full py-2.5 bg-green-50 border border-green-200 text-green-700 font-display font-black text-[10px] tracking-widest uppercase rounded-lg flex items-center justify-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>VERIFIED ✓</span>
                        </div>
                      );
                    }

                    if (isTimerActive) {
                      return (
                        <div className="w-full py-2.5 bg-amber-50/50 border border-amber-200 text-amber-700 font-mono font-bold text-xs tracking-wider uppercase rounded-lg flex flex-col items-center justify-center gap-1">
                          <span className="text-[8px] text-zinc-500 font-sans tracking-normal font-normal">VERIFYING IN PROGRESS</span>
                          <div className="flex items-center gap-1.5 font-bold">
                            <Clock className="w-3.5 h-3.5 text-amber-500 animate-spin" style={{ animationDuration: '3s' }} />
                            <span>{getTimerText(endTime)}</span>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <a
                        id={`btn-verify-now-${ticket.id}`}
                        href={getWhatsAppLink(ticket)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => startVerification(ticket.id)}
                        className="w-full py-2 bg-game-red hover:bg-red-700 text-white font-display font-black text-[11px] tracking-widest uppercase rounded-lg shadow-md hover:shadow-red-600/15 transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center"
                      >
                        Verify Now
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    );
                  })()}

                  <button
                    id={`btn-delete-${ticket.id}`}
                    type="button"
                    onClick={() => {
                      onDeleteTicket(ticket.id);
                    }}
                    className="w-full py-1.5 text-zinc-400 hover:text-red-600 font-mono text-[9px] tracking-widest uppercase rounded flex items-center justify-center gap-1 hover:bg-red-50/50 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    REMOVE PASS
                  </button>
                </div>

              </div>

            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Guidebox explaining verification helper */}
      <div className="bg-white border border-zinc-200 p-4 rounded-xl flex gap-3 text-xs text-zinc-500 text-left shadow-xs">
        <BadgeInfo className="w-4 h-4 text-game-red shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-zinc-900 block uppercase font-display tracking-wider text-[11px]">How does Verification work?</span>
          <p className="font-sans text-[11px] leading-relaxed text-zinc-600">
            রেজিস্ট্রেশন কমপ্লিট হওয়ার পর <span className="text-game-red font-semibold uppercase">"Verify Now"</span> বাটনে ক্লিক করুন। এটি আপনার ২০ মিনিটের একটি লাইভ কাউন্টডাউন টাইমার চালু করবে এবং আমাদের হেল্পলাইন টিম আপনার তথ্য সঠিক সময়ে ভেরিফাই করে টিকিটটি সবুজ <span className="text-green-600 font-semibold">"Confirmed"</span> করে দেবে!
          </p>
        </div>
      </div>
    </div>
  );
}
