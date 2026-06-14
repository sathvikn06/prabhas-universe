import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { MOVIE_UNIVERSES, MovieId } from '../data/movies';
import { useCinematicScroll } from '../hooks/useCinematicScroll';

export function Multiverse() {
  const { setActiveUniverse, searchQuery } = useTheme();
  const { skewY, scaleDown } = useCinematicScroll();

  const multiverseIds: MovieId[] = useMemo(() => {
    let ids = Object.keys(MOVIE_UNIVERSES).filter(id => id !== 'home') as MovieId[];
    const lowerQuery = searchQuery.toLowerCase().trim();
    if (lowerQuery) {
      ids = ids.filter(id => {
        const movie = MOVIE_UNIVERSES[id];
        return movie.title.toLowerCase().includes(lowerQuery) || 
               (movie.subtitle && movie.subtitle.toLowerCase().includes(lowerQuery));
      });
    }
    return ids;
  }, [searchQuery]);

  return (
    <section className="py-24 relative overflow-hidden min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl md:text-4xl font-heading font-bold uppercase tracking-[0.3em] mb-4 text-[var(--theme-text-primary)]"
        >
          Select a Portal
        </motion.h2>
        <p className="text-[var(--theme-text-secondary)] text-xs md:text-sm uppercase tracking-widest">
          Enter The Movie Multiverse
        </p>
      </div>

      <motion.div 
        style={{ skewY, scale: scaleDown }}
        className="flex-1 w-full overflow-hidden flex items-center justify-center transform-gpu"
      >
        <div className="flex overflow-x-auto snap-x snap-mandatory hide-scroll-bar px-[5vw] gap-8 md:gap-16 pb-12 w-full max-w-[100vw]">
           {multiverseIds.map((id, index) => {
             const movie = MOVIE_UNIVERSES[id];
             return (
               <motion.div
                 key={id}
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: index * 0.1 }}
                 className="snap-center shrink-0 w-[70vw] md:w-[350px] aspect-[2/3] relative group cursor-pointer overflow-hidden rounded-md border border-white/5"
                 onClick={() => {
                   window.scrollTo({ top: 0, behavior: 'smooth' });
                   setActiveUniverse(id);
                 }}
               >
                 {/* Portal Visual Representation based on theme config */}
                 <div 
                   className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110"
                   style={{ 
                     background: `linear-gradient(to bottom right, ${movie.theme.base}, ${movie.theme.surface})` 
                   }}
                 />
                 
                 {/* Abstract portal ring inside */}
                 <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 aspect-square rounded-full border border-[white]/10 group-hover:border-white/30 transition-colors duration-700 pointer-events-none flex items-center justify-center">
                    <div 
                      className="w-1/2 h-1/2 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-1000"
                      style={{ backgroundColor: movie.theme.accent }}
                    />
                 </div>

                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                 <div className="absolute bottom-0 left-0 right-0 p-8 text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                   <p className="text-[var(--theme-text-secondary)] text-[10px] md:text-xs tracking-[0.2em] mb-2 uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                     Enter Universe
                   </p>
                   <h3 
                     className="text-xl md:text-3xl font-bold uppercase tracking-widest text-[#ffffff] drop-shadow-lg"
                     style={{ fontFamily: movie.theme.font }}
                   >
                     {movie.title}
                   </h3>
                 </div>
               </motion.div>
             )
           })}
        </div>
      </motion.div>
      <style>{`
        .hide-scroll-bar::-webkit-scrollbar {
          display: none;
        }
        .hide-scroll-bar {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
    </section>
  );
}
