import { motion } from 'motion/react';
import { Award, Trophy, Crown, Sparkles } from 'lucide-react';
import { PrizeItem } from '../types';

interface PrizeCardProps {
  prize: PrizeItem;
  key?: any;
}

export default function PrizeCard({ prize }: PrizeCardProps) {
  // Select icon based on rank
  const renderIcon = () => {
    switch (prize.rank) {
      case 1:
        return (
          <div className="relative">
            <div className="absolute inset-0 bg-red-600/40 blur-md rounded-full animate-pulse" />
            <Trophy className="w-14 h-14 text-white drop-shadow-[0_0_20px_rgba(234,29,44,0.9)] relative z-10" />
          </div>
        );
      case 2:
        return (
          <div className="relative">
            <div className="absolute inset-0 bg-zinc-600/20 blur-md rounded-full" />
            <Crown className="w-11 h-11 text-zinc-300 drop-shadow-[0_0_15px_rgba(212,212,216,0.6)] relative z-10" />
          </div>
        );
      case 3:
        return (
          <div className="relative">
            <div className="absolute inset-0 bg-red-950/20 blur-md rounded-full" />
            <Award className="w-11 h-11 text-red-500 drop-shadow-[0_0_10px_rgba(234,29,44,0.5)] relative z-10" />
          </div>
        );
    }
  };

  const isGrandPrize = prize.rank === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ 
        type: 'spring', 
        stiffness: 100, 
        damping: 15,
        delay: prize.rank * 0.15
      }}
      whileHover={{ y: isGrandPrize ? -12 : -8, scale: isGrandPrize ? 1.05 : 1.02 }}
      className={`relative transition-all duration-300 rounded-none w-full ${
        isGrandPrize
          ? 'bg-red-700/20 border-t-4 border-game-red md:scale-110 shadow-2xl shadow-game-red/20 z-10 py-10 px-6 sm:px-8'
          : 'bg-zinc-900/50 border-t-2 border-game-red p-8 backdrop-blur-xs'
      }`}
    >
      {/* Absolute badge for Grand Prize Champion */}
      {isGrandPrize && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-game-red px-6 py-1.5 text-[9px] font-black uppercase tracking-[0.3em] text-white shadow-lg whitespace-nowrap">
          ★ CHAMPION ★
        </div>
      )}

      <div className="flex flex-col items-center text-center h-full">
        {/* Dynamic Category Indicator */}
        <span className="text-game-accent font-bold uppercase tracking-widest text-[10px] mb-3 select-none">
          {prize.badge}
        </span>

        {/* Prize Icon */}
        <div className="mb-4">
          {renderIcon()}
        </div>

        {/* Rank Header in Bengali & English */}
        <div className="mb-3 space-y-1">
          <p className="text-[9px] font-mono text-zinc-500 tracking-widest uppercase">{prize.bengaliTitle}</p>
          <h3 className={`font-black font-display text-white tracking-wide uppercase ${isGrandPrize ? 'text-2xl' : 'text-lg'}`}>
            {prize.rank === 1 ? '🥇 FIRST PRIZE' : prize.rank === 2 ? '🥈 SECOND PRIZE' : '🥉 THIRD PRIZE'}
          </h3>
        </div>

        {/* Main Reward text */}
        <div className={`my-4 py-3 border-y border-zinc-800/60 w-full ${isGrandPrize ? 'bg-red-950/20 border-red-900/30' : ''}`}>
          <span className={`block font-black font-game text-white tracking-wider uppercase ${isGrandPrize ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
            {prize.title.replace(' 💎', '')}
          </span>
          <span className="block text-game-accent font-mono text-xs font-semibold tracking-wider mt-1.5">
            💎 {prize.diamonds} VALUE
          </span>
        </div>

        {/* Bottom Tagline / Detail */}
        <p className="text-zinc-400 text-xs mt-2 leading-relaxed font-sans max-w-[240px]">
          {prize.tagline}
        </p>

        {/* Value Tag */}
        <div className="mt-6 font-mono text-[10px] text-zinc-500 bg-zinc-950/80 border border-zinc-900 px-4 py-1.5 rounded-none w-full">
          EST. VALUE: <span className="text-white font-semibold font-display">{prize.valueString}</span>
        </div>
      </div>
    </motion.div>
  );
}
