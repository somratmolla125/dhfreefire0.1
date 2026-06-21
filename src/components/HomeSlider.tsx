import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface Slide {
  id: number;
  imageUrl: string;
  title: string;
  subtitle: string;
}

const DEFAULT_SLIDES: Slide[] = [
  {
    id: 1,
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200',
    title: 'DH ESPORTS FREE FIRE CHAMPIONSHIP',
    subtitle: 'নিবন্ধন করুন এবং আপনার যুদ্ধক্ষেত্রের সেরা নৈপুণ্য প্রদর্শন করুন'
  },
  {
    id: 2,
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1200',
    title: '1,900+ DIAMOND MONTHLY TOP-UP',
    subtitle: 'প্রথম, দ্বিতীয় ও তৃতীয় স্থান অধিকারীদের জন্য আকর্ষণীয় মেম্বারশিপ পুরস্কার'
  },
  {
    id: 3,
    imageUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=1200',
    title: 'STRICT NO-CHEAT POLICY',
    subtitle: 'শতভাগ নিরাপদ ও নির্ভরযোগ্য টুর্নামেন্ট ইনফ্রাস্ট্রাকচার'
  }
];

export default function HomeSlider() {
  const [slides, setSlides] = useState<Slide[]>(DEFAULT_SLIDES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-play feature
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentIndex, isPlaying]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Variants for slide animation transitions
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.4 }
      }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 }
      }
    })
  };

  return (
    <div 
      className="relative w-full max-w-4xl mx-auto aspect-video rounded-3xl overflow-hidden bg-zinc-950 border border-zinc-900 group"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Slide Image Frame */}
      <div className="absolute inset-0 select-none">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            {/* Dark glass cover mask for typography eligibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
            <img 
              src={slides[currentIndex].imageUrl} 
              alt={slides[currentIndex].title}
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Labels Overlays */}
      <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 z-20 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-2 max-w-xl"
          >
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-game-red bg-game-red/15 border border-game-red/30 px-2.5 py-1 rounded-sm uppercase inline-block">
              DH TOURNAMENT UPDATES
            </span>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-display font-black text-white italic tracking-tighter uppercase leading-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
              {slides[currentIndex].title}
            </h2>
            <p className="text-zinc-350 text-xs sm:text-sm font-sans font-medium line-clamp-2 md:line-clamp-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
              {slides[currentIndex].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Touch Interaction Control Buttons */}
      <button
        type="button"
        id="slider-prev-btn"
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-black/60 hover:bg-game-red/80 text-white rounded-full border border-zinc-800/80 hover:border-game-red/30 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 -translate-x-2 cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        type="button"
        id="slider-next-btn"
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-black/60 hover:bg-game-red/80 text-white rounded-full border border-zinc-800/80 hover:border-game-red/30 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 translate-x-2 cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Micro-Controls Bar: Playback State & Dots Indicators */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 rounded-full bg-black/50 border border-zinc-800/60 text-zinc-400 hover:text-white backdrop-blur-sm cursor-pointer transition-colors"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
        </button>
      </div>

      <div className="absolute bottom-4 right-6 sm:bottom-6 sm:right-10 z-20 flex items-center gap-1.5">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => handleDotClick(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentIndex ? 'w-6 bg-game-red' : 'w-1.5 bg-zinc-650 hover:bg-zinc-400'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
