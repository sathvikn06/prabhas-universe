import React from 'react';
import { motion, useTransform, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { MOVIE_UNIVERSES } from '../data/movies';
import { ParticleEffect } from './ParticleEffect';
import { CinematicVideoPlayer } from './CinematicVideoPlayer';
import { useCinematicScroll } from '../hooks/useCinematicScroll';

export function MovieDetail() {
  const { activeUniverse, cinemaModePlayerId, setCinemaModePlayerId } = useTheme();
  const movie = MOVIE_UNIVERSES[activeUniverse];

  const { scrollYProgress, skewY, stretchBackground, getParallaxY } = useCinematicScroll();
  const yHero = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const [portalOpened, setPortalOpened] = React.useState(false);

  const yParallaxFast = getParallaxY(0.4);

  if (!movie) return null;

  return (
    <div className="relative">
      {/* Dynamic Environment Particle Effect Simulator */}
      <motion.div 
        style={{ scale: stretchBackground }}
        className="fixed inset-0 pointer-events-none z-0 transform-gpu"
      >
        <div 
          className="w-full h-full opacity-30 absolute inset-0 transition-colors duration-1000"
          style={{
            background: `radial-gradient(circle at 50% 50%, transparent 20%, ${movie.theme.base} 100%)`
          }}
        />
        {activeUniverse === 'salaar' && (
          <>
             {/* Khansaar Smoke Layers */}
             <motion.div 
               animate={{ x: ["-10%", "10%", "-10%"] }} 
               transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
               className="absolute inset-0 opacity-40 mix-blend-screen overflow-hidden"
               style={{
                 backgroundImage: 'radial-gradient(ellipse at center, rgba(150,150,150,0.5) 0%, transparent 70%)',
                 backgroundSize: '150% 150%',
                 filter: 'blur(60px)',
                 transform: 'translateY(10%)',
               }}
             />
             <motion.div 
               animate={{ x: ["10%", "-10%", "10%"] }} 
               transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
               className="absolute inset-0 opacity-30 mix-blend-screen scale-150 overflow-hidden"
               style={{
                 backgroundImage: 'radial-gradient(ellipse at bottom, rgba(204,0,0,0.2) 0%, transparent 60%)',
                 filter: 'blur(80px)'
               }}
             />
          </>
        )}
        {activeUniverse === 'varsham' && (
          <div 
            className="fixed inset-0 pointer-events-none z-10 animate-rain"
            style={{
              background: 'repeating-linear-gradient(transparent 0px, transparent 15px, rgba(255,255,255,0.15) 16px)'
            }}
          />
        )}
        <AmbientGlow accentColor={movie.theme.accent} />
        <ParticleEffect theme={activeUniverse} accentColor={movie.theme.accent} />
      </motion.div>

      {/* Cinematic Hero */}
      <section className="relative min-h-screen flex flex-col justify-end pb-24 md:pb-32 px-6 md:px-12 z-10 overflow-hidden">
        <motion.div 
          style={{ y: yHero, opacity: opacityHero, skewY }}
          className={`absolute inset-0 flex flex-col items-center justify-center z-20`}
        >
          {movie.assets?.background && (
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-screen"
              style={{ backgroundImage: `url(${movie.assets.background})` }}
            />
          )}

          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center pointer-events-auto">
            {movie.assets?.gallery?.[0] && (
              <img src={movie.assets.gallery[0]} alt={`${movie.title} Portal`} className="absolute inset-0 w-full h-full object-cover brightness-[0.4] z-[-1]" />
            )}
            
            {movie.assets?.logo ? (
              <img src={movie.assets.logo} alt={movie.title} className="h-48 md:h-64 object-contain opacity-90 drop-shadow-2xl z-10 mb-8" />
            ) : (
              <h2 className="text-[50px] md:text-[80px] font-bold tracking-[8px] mb-2 drop-shadow-2xl font-heading uppercase" style={{ color: movie.theme.textPrimary }}>
                {movie.title}
              </h2>
            )}
            
            <div className="text-[16px] md:text-[24px] mb-8 drop-shadow-lg font-bold tracking-[6px] uppercase" style={{ color: movie.theme.accent }}>
              Enter the World of {movie.title}
            </div>

            <button 
              onClick={() => setPortalOpened(true)}
              className="px-10 py-4 text-lg border-none rounded-[30px] cursor-pointer transition-transform hover:scale-105 shadow-2xl z-50 relative pointer-events-auto overflow-hidden group"
              style={{ backgroundColor: movie.theme.accent, color: movie.theme.base }}
            >
              <span className="relative z-10 font-bold tracking-widest">{portalOpened ? 'PORTAL OPENING...' : 'ENTER PORTAL'}</span>
              {portalOpened && (
                  <motion.div 
                    layoutId="portal-ripple"
                    initial={{ scale: 0, opacity: 0.8 }}
                    animate={{ scale: 20, opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0 bg-white rounded-full z-0 pointer-events-none"
                  />
              )}
            </button>
            {portalOpened && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-xl md:text-2xl tracking-widest font-semibold drop-shadow-2xl uppercase"
                style={{ color: movie.theme.textPrimary }}
              >
                WELCOME TO {movie.title}
              </motion.div>
            )}
          </div>
        </motion.div>

        <div className={`max-w-7xl mx-auto w-full relative z-20 hidden`}>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[var(--theme-accent)] uppercase tracking-[0.3em] text-sm font-semibold mb-4"
          >
            {movie.subtitle} // THE UNIVERSE
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-widest text-[var(--theme-text-primary)] mb-8"
            style={{ fontFamily: movie.theme.font }}
          >
            {movie.assets?.logo ? (
               <img src={movie.assets.logo} alt={movie.title} className="h-24 md:h-40 xl:h-48 object-contain" />
            ) : (
               movie.title
            )}
          </motion.h1>
        </div>
      </section>

      {/* Story & Character */}
      <section className="relative py-24 z-10 border-t border-[var(--theme-surface)]/50 bg-[var(--theme-base)]/80 backdrop-blur-md">
        <motion.div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h3 className="text-[var(--theme-text-secondary)] uppercase tracking-[0.2em] text-xs font-semibold mb-6 border-l-2 pl-4" style={{ borderColor: movie.theme.accent }}>Story Overview</h3>
            <p className="text-xl md:text-3xl leading-relaxed text-[var(--theme-text-primary)]">
              {movie.description}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-[var(--theme-text-secondary)] uppercase tracking-[0.2em] text-xs font-semibold mb-6 border-l-2 pl-4" style={{ borderColor: movie.theme.accent }}>Character Arc</h3>
            <p className="text-3xl md:text-5xl font-bold uppercase tracking-wide text-[var(--theme-accent)]" style={{ fontFamily: movie.theme.font }}>
              {movie.character}
            </p>
            
            <div className="mt-12 flex flex-col gap-4">
              <h4 className="text-[var(--theme-text-secondary)] text-sm uppercase tracking-widest">Cast</h4>
              <ul className="grid grid-cols-2 gap-4">
                {movie.cast?.map(actor => (
                  <li key={actor} className="text-[var(--theme-text-primary)] tracking-wide">{actor}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Cinematic Video Context Simulation */}
      <div className={`relative ${cinemaModePlayerId ? 'z-[60]' : 'z-10'} bg-[var(--theme-surface)]/90 backdrop-blur-xl transition-all duration-700`}>
        <AnimatePresence>
          {cinemaModePlayerId && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              onClick={() => setCinemaModePlayerId(null)}
              className="fixed inset-0 bg-black/95 z-40 backdrop-blur-sm cursor-pointer"
            />
          )}
        </AnimatePresence>
        
        <CinematicVideoPlayer 
          theme={activeUniverse} 
          baseColor={movie.theme.base} 
          accentColor={movie.theme.accent}
          skewY={skewY}
          videoId={movie.assets?.trailerVideoId}
          thumbnail={movie.assets?.trailerThumbnail}
        />
        
        {movie.assets?.musicVideos && movie.assets.musicVideos.length > 0 && (
          <div className="max-w-7xl mx-auto px-6 md:px-12 pb-32">
            <h3 className="text-2xl md:text-4xl font-heading uppercase tracking-widest text-center mb-12 drop-shadow-md" style={{ color: movie.theme.accent }}>
              Music Videos
            </h3>
            <div className="flex flex-col gap-16 md:gap-24">
               {movie.assets.musicVideos.map(vidId => (
                 <div key={vidId} className="w-full">
                   <CinematicVideoPlayer 
                     theme={activeUniverse} 
                     baseColor={movie.theme.base} 
                     accentColor={movie.theme.accent}
                     skewY={skewY}
                     videoId={vidId}
                     thumbnail={`https://img.youtube.com/vi/${vidId}/maxresdefault.jpg`}
                   />
                 </div>
               ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Production Details / Gallery */}
      <section className="relative py-32 z-10 bg-[var(--theme-surface)]/95 backdrop-blur-3xl border-t border-[var(--theme-base)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            {movie.assets?.gallery && movie.assets.gallery.length > 0 && (
               <div className="mb-24">
                 <h3 className="text-2xl font-heading uppercase tracking-widest text-[var(--theme-accent)] mb-12">Cinematic Gallery</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                   {movie.assets.gallery.map((img, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="aspect-[2/3] overflow-hidden border border-white/10 rounded-sm"
                      >
                         <img src={img} alt={`${movie.title} Poster ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                      </motion.div>
                   ))}
                 </div>
               </div>
            )}
            
            {(movie.facts && movie.facts.length > 0) && (
              <>
                <h3 className="text-2xl font-heading uppercase tracking-widest text-[var(--theme-accent)] mb-12">Universe Archives</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                  {movie.facts.map((fact, idx) => (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      key={idx} 
                      className="p-8 border border-[var(--theme-accent)]/10 bg-[var(--theme-base)]/50 backdrop-blur-sm"
                    >
                      <p className="text-[var(--theme-text-primary)] leading-relaxed text-sm md:text-base">
                        {fact}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </>
            )}
        </div>
      </section>
    </div>
  );
}

function AmbientGlow({ accentColor }: { accentColor: string }) {
  // Renders background colored glow
  return (
    <div className="absolute inset-0 flex items-center justify-center opacity-50 z-0 pointer-events-none">
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="w-[120vw] h-[120vw] absolute blur-[150px] mix-blend-screen"
        style={{
          background: `conic-gradient(from 180deg at 50% 50%, transparent 0deg, ${accentColor}40 180deg, transparent 360deg)`
        }}
      />
    </div>
  );
}
