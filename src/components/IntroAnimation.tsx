import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Swords, Flame, Target, Zap } from 'lucide-react';

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<'loading' | 'title' | 'ready'>('loading');

  useEffect(() => {
    // Fast load simulation that matches Free Fire boot-up speed
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStage('title');
          return 100;
        }
        // Random incremental steps for realistic load feel
        const increment = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (stage === 'title') {
      // Show the DH Free Fire Tournament spectacular logo for 1.8 seconds, then go to ready
      const timer = setTimeout(() => {
        setStage('ready');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center overflow-hidden scanlines">
      {/* Heavy Cyber Grid Background */}
      <div className="absolute inset-0 gaming-grid opacity-30 pointer-events-none" />

      {/* Cyber Corner Accents */}
      <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-game-red opacity-60" />
      <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-game-red opacity-60" />
      <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-game-red opacity-60" />
      <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-game-red opacity-60" />

      {/* Intro Skip button right at top corners */}
      <button
        id="btn-skip-intro"
        onClick={onComplete}
        className="absolute top-8 right-8 z-50 text-xs text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-game-red font-display tracking-widest px-4 py-2 rounded-full transition-all flex items-center gap-1.5 duration-200 cursor-pointer"
      >
        <Zap className="w-3.5 h-3.5 text-game-red animate-pulse" />
        SKIP INTRO
      </button>

      <AnimatePresence mode="wait">
        {stage === 'loading' && (
          <motion.div
            key="loading-stage"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center max-w-sm px-6 text-center"
          >
            {/* Animated Loading Crosshair */}
            <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
              {/* Outer ticking ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                className="absolute inset-0 border-2 border-dashed border-zinc-700 rounded-full"
              />
              
              {/* Pulsing Game Red Rings */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.7, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute inset-3 border border-game-red rounded-full"
              />

              {/* Central Shield Icon */}
              <div className="absolute bg-zinc-950/90 w-16 h-16 rounded-full border border-game-red shadow-[0_0_15px_rgba(234,29,44,0.4)] flex items-center justify-center">
                <Shield className="w-8 h-8 text-game-red animate-pulse" />
              </div>

              {/* Revolving bullet indicators */}
              <div className="absolute top-0 text-game-red text-xs font-display flex gap-1 animate-ping">
                <Target className="w-4 h-4 text-game-accent" />
              </div>
            </div>

            {/* Status indicators */}
            <span className="font-display text-game-red font-bold text-xs tracking-[0.25em] mb-2 uppercase flex items-center gap-2">
              <Swords className="w-4 h-4 text-game-red animate-bounce" />
              Connecting to Battleground...
            </span>

            <span className="font-mono text-zinc-400 text-xs tracking-wider mb-4">
              DH TOURNAMENT ENGINE v3.4.9
            </span>

            {/* Custom progress bar */}
            <div className="w-64 h-1.5 bg-zinc-900 border border-zinc-800 rounded-full overflow-hidden p-[1px] relative">
              <motion.div
                className="h-full bg-linear-to-r from-game-red via-game-accent to-orange-500 rounded-full shadow-[0_0_8px_rgba(234,29,44,0.8)]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            <div className="mt-3 flex justify-between w-64 font-mono text-[10px] text-zinc-500">
              <span className="animate-pulse">LOADING RESOURCES...</span>
              <span>{progress}%</span>
            </div>
          </motion.div>
        )}

        {stage === 'title' && (
          <motion.div
            key="title-stage"
            initial={{ opacity: 0, scale: 0.85, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.15, filter: 'blur(10px)' }}
            transition={{ type: 'spring', damping: 15 }}
            className="flex flex-col items-center justify-center text-center px-4 relative"
          >
            {/* Background explosive glow */}
            <div className="absolute w-72 h-72 bg-game-red/20 rounded-full filter blur-[100px] pointer-events-none -z-10 animate-fire-flicker" />

            <motion.div
              initial={{ opacity: 0, rotate: -180 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
              className="mb-6"
            >
              <div className="p-5 bg-gradient-to-br from-zinc-900 to-zinc-950 border-2 border-game-red rounded-2xl shadow-[0_0_30px_rgba(234,29,44,0.6)] animate-pulse-glow">
                <Flame className="w-14 h-14 text-game-red fill-game-red/20 animate-bounce" />
              </div>
            </motion.div>

            {/* SUB TITLE (Glow effect) */}
            <motion.p
              initial={{ letterSpacing: '0.1em' }}
              animate={{ letterSpacing: '0.3em' }}
              transition={{ duration: 1.2 }}
              className="font-display font-medium text-zinc-400 text-xs sm:text-sm uppercase tracking-[0.3em] mb-3"
            >
              🔴 REGISTRATION SYSTEM LIVE
            </motion.p>

            {/* BIG ANNOUNCEMENT TITLE */}
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-white tracking-tighter uppercase relative drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] filter">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">DH </span>
              <span className="text-game-red drop-shadow-[0_0_20px_rgba(234,29,44,0.8)] animate-pulse">FREEFIRE</span>
              <br className="sm:hidden" />
              <span className="text-white text-2xl sm:text-5xl md:text-6xl block sm:inline ml-0 sm:ml-4 font-black">TOURNAMENT</span>
            </h1>

            {/* Slogan */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-zinc-500 font-game tracking-widest text-xs sm:text-sm mt-4 uppercase border-y border-zinc-900 py-2 px-6"
            >
              ★ SURVIVE TO THE END • WIN ULTIMATE PRIZES ★
            </motion.p>
          </motion.div>
        )}

        {stage === 'ready' && (
          <motion.div
            key="ready-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center"
          >
            {/* Cinematic Enter button */}
            <motion.button
              id="btn-enter-arena"
              initial={{ scale: 0.8 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              whileTap={{ scale: 0.95 }}
              onClick={onComplete}
              className="px-8 py-5 bg-gradient-to-r from-game-red via-red-600 to-orange-600 rounded-xl font-display font-black text-xl tracking-[0.15em] text-white shadow-[0_0_35px_rgba(234,29,44,0.6)] hover:shadow-[0_0_55px_rgba(234,29,44,0.9)] hover:border-white transition-all cursor-pointer flex items-center gap-3 border border-game-accent"
            >
              <Swords className="w-6 h-6 text-white animate-spin-slow" />
              ENTER THE ARENA
            </motion.button>
            <span className="text-zinc-500 font-mono text-[10px] tracking-wider mt-4 animate-pulse">
              CLICK TO ACCESS DH TOURNAMENT DASHBOARD
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
