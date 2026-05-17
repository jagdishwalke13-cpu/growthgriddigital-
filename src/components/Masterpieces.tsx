import React, { useState, useRef, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Share2, ChevronLeft, ChevronRight } from 'lucide-react';

const REEL_POSTER = '/reel-poster.svg';

type MasterpieceItem = {
  id: string;
  title: string;
  url: string;
};

const masterpieceReels: MasterpieceItem[] = [
  { id: '1', title: 'Cinematic Reel 01', url: '/website reels/reels 1.mp4' },
  { id: '2', title: 'Cinematic Reel 02', url: '/website reels/reels 2.mp4' },
  { id: '3', title: 'Cinematic Reel 03', url: '/website reels/reels 3.mp4' },
  { id: '4', title: 'Cinematic Reel 04', url: '/website reels/reels 4.mp4' },
  { id: '5', title: 'Cinematic Reel 05', url: '/website reels/reels 5.mp4' },
];

type MasterpieceCardProps = {
  item: MasterpieceItem;
  index: number;
  isActive: boolean;
  isPlaying: boolean;
  isMobile: boolean;
  onTogglePlayback: (index: number) => void;
};

const MasterpieceCard = memo(({ item, index, isActive, isPlaying, isMobile, onTogglePlayback }: MasterpieceCardProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!isActive || !isPlaying) {
      video.pause();
      if (video.currentTime > 0) {
        video.currentTime = 0;
      }
      return;
    }

    video.play().catch(() => {
      onTogglePlayback(index);
    });
  }, [index, isActive, isPlaying, onTogglePlayback]);

  if (isMobile) {
    return (
      <div className="w-full flex-shrink-0 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4 }}
          onClick={() => onTogglePlayback(index)}
          className="w-full aspect-[9/16] bg-[#0B0B0C] rounded-3xl border border-white/10 overflow-hidden relative group shadow-2xl cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#061126] via-[#0D1632] to-[#020509]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,217,255,0.16),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(30,144,255,0.14),_transparent_20%)]" />
          <img
            src={REEL_POSTER}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
          />

          <video
            ref={videoRef}
            src={item.url}
            muted
            loop
            playsInline
            preload="metadata"
            poster={REEL_POSTER}
            className="absolute inset-0 w-full h-full object-cover transform-gpu will-change-transform backface-hidden transition-opacity duration-500"
            style={{ opacity: isPlaying ? 1 : 0, imageRendering: 'optimizeSpeed' } as React.CSSProperties}
          />

          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlayback(index);
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center z-30 hover:bg-white/30 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-white fill-white" />
            ) : (
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            )}
          </motion.button>

          <motion.button
            className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white/20 border border-white/30 flex items-center justify-center z-30 hover:bg-white/30 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Share2 className="w-5 h-5 text-white" />
          </motion.button>

          <div className="absolute bottom-6 left-6 z-20">
            <div className="px-3 py-2 bg-black/60 border border-white/10 rounded-xl">
              <p className="text-sm font-bold text-white">{item.title}</p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      layout
      animate={{
        scale: isActive ? 1 : 0.75,
        opacity: isActive ? 1 : 0.4,
      }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      onClick={() => onTogglePlayback(index)}
      className={`relative flex-shrink-0 aspect-[9/16] rounded-3xl border border-white/10 overflow-hidden group max-w-[400px] ${
        isActive ? 'w-[400px]' : 'w-[250px]'
      } cursor-pointer`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#061126] via-[#0D1632] to-[#020509]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,217,255,0.16),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(30,144,255,0.14),_transparent_20%)]" />
      <img
        src={REEL_POSTER}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
      />

      <video
        ref={videoRef}
        src={item.url}
        muted
        loop
        playsInline
        preload="metadata"
        poster={REEL_POSTER}
        className="absolute inset-0 w-full h-full object-cover transform-gpu will-change-transform backface-hidden transition-opacity duration-500"
        style={{ opacity: isPlaying ? 1 : 0, imageRendering: 'optimizeSpeed' } as React.CSSProperties}
      />

      {isActive && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[#1E90FF]/20 border-2 border-[#1E90FF]/40 flex items-center justify-center z-20 hover:bg-[#1E90FF]/30 transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-10 h-10 text-white fill-white" />
          ) : (
            <Play className="w-10 h-10 text-white fill-white ml-1" />
          )}
        </motion.div>
      )}

      {isActive && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-8 left-8 right-8 z-20"
        >
          <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
          <div className="flex gap-3">
            <button
              onClick={(e) => e.stopPropagation()}
              className="px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-sm text-white hover:bg-white/30 transition-colors"
            >
              View
            </button>
            <button
              onClick={(e) => e.stopPropagation()}
              className="px-4 py-2 bg-[#00D9FF]/20 border border-[#00D9FF]/40 rounded-lg text-sm text-[#00D9FF] hover:bg-[#00D9FF]/30 transition-colors"
            >
              Share
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
});

MasterpieceCard.displayName = 'MasterpieceCard';

export const Masterpieces: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleTouchStart = useRef(0);
  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchStart = handleTouchStart.current;
    const touchEnd = e.changedTouches[0].clientX;

    if (touchStart - touchEnd > 50) {
      setActiveIndex((prev) => (prev + 1) % masterpieceReels.length);
      setPlayingIndex(null);
    } else if (touchEnd - touchStart > 50) {
      setActiveIndex((prev) => (prev - 1 + masterpieceReels.length) % masterpieceReels.length);
      setPlayingIndex(null);
    }
  };

  const handleCardToggle = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
      setPlayingIndex(index);
      return;
    }

    setPlayingIndex((prev) => (prev === index ? null : index));
  };

  const nextCard = () => {
    setActiveIndex((prev) => (prev + 1) % masterpieceReels.length);
    setPlayingIndex(null);
  };

  const prevCard = () => {
    setActiveIndex((prev) => (prev - 1 + masterpieceReels.length) % masterpieceReels.length);
    setPlayingIndex(null);
  };

  return (
    <section className="relative z-10 px-6 md:px-20 py-24 overflow-hidden">
      <div className="absolute -top-40 right-0 w-96 h-96 bg-[#1E90FF]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 left-0 w-96 h-96 bg-[#00D9FF]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
            Master<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#1E90FF]">pieces</span>
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 font-light tracking-wide">
            Showreel / Motion Graphics
          </p>
        </motion.div>

        {!isMobile && (
          <div className="relative group">
            <button
              onClick={prevCard}
              className="absolute -left-16 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/30 transition-all z-30"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <div className="flex justify-center items-center gap-6 px-20">
              <AnimatePresence mode="sync">
                {masterpieceReels.map((item, index) => (
                  <MasterpieceCard
                    key={item.id}
                    item={item}
                    index={index}
                    isActive={index === activeIndex}
                    isPlaying={playingIndex === index}
                    isMobile={false}
                    onTogglePlayback={handleCardToggle}
                  />
                ))}
              </AnimatePresence>
            </div>

            <button
              onClick={nextCard}
              className="absolute -right-16 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/30 transition-all z-30"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            <div className="flex justify-center gap-3 mt-12">
              {masterpieceReels.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setActiveIndex(index);
                    setPlayingIndex(null);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    index === activeIndex
                      ? 'bg-[#00D9FF] w-8'
                      : 'bg-white/20 w-2 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {isMobile && (
          <div
            ref={containerRef}
            className="relative"
            onTouchStart={(e) => {
              handleTouchStart.current = e.touches[0].clientX;
            }}
            onTouchEnd={handleTouchEnd}
          >
            <div className="overflow-hidden">
              <motion.div
                className="flex gap-4"
                animate={{ x: -activeIndex * (100 + 16) + '%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                {masterpieceReels.map((item, index) => (
                  <MasterpieceCard
                    key={item.id}
                    item={item}
                    index={index}
                    isActive={index === activeIndex}
                    isPlaying={playingIndex === index}
                    isMobile={true}
                    onTogglePlayback={handleCardToggle}
                  />
                ))}
              </motion.div>
            </div>

            <button
              onClick={prevCard}
              className="absolute -left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center z-30 active:scale-95"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>

            <button
              onClick={nextCard}
              className="absolute -right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center z-30 active:scale-95"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>

            <div className="flex justify-center gap-2 mt-8">
              {masterpieceReels.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setActiveIndex(index);
                    setPlayingIndex(null);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    index === activeIndex
                      ? 'bg-[#00D9FF] w-6'
                      : 'bg-white/20 w-2 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
