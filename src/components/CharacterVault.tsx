import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHARACTERS, CharacterInfo } from '../data/characters';
import { MOVIE_UNIVERSES } from '../data/movies';
import { useTheme } from '../context/ThemeContext';
import { ParticleEffect } from './ParticleEffect';

export function CharacterVault() {
  const [selectedChar, setSelectedChar] = useState<CharacterInfo | null>(null);
  
  const { searchQuery } = useTheme();
  const [filterEra, setFilterEra] = useState('All');
  const [filterGenre, setFilterGenre] = useState('All');

  const legends = CHARACTERS.filter(c => c.isLegend);
  
  const filteredVault = useMemo(() => {
    return CHARACTERS.filter(c => {
      const lowerQuery = searchQuery.toLowerCase().trim();
      const matchSearch = !lowerQuery || c.name.toLowerCase().includes(lowerQuery) || c.movie.toLowerCase().includes(lowerQuery);
      const matchEra = filterEra === 'All' || c.era === filterEra;
      const matchGenre = filterGenre === 'All' || c.genre.includes(filterGenre);
      return matchSearch && matchEra && matchGenre;
    });
  }, [searchQuery, filterEra, filterGenre]);

  const uniqueEras = ['All', ...Array.from(new Set(CHARACTERS.map(c => c.era)))];
  // naive genre extraction
  const allGenres = CHARACTERS.flatMap(c => c.genre.split(' '));
  const uniqueGenres = ['All', ...Array.from(new Set(allGenres)).filter(g => g !== 'Epic' && g !== 'Comedy' && g !== 'Drama' && g !== 'Action' && g !== 'Thriller' && g !== 'Sci-Fi' || ['Action', 'Drama', 'Thriller', 'Epic Fantasy', 'Sci-Fi', 'Romance', 'Comedy'].includes(g))]; // Simplified extraction

  return (
    <section id="characters" className="py-24 relative bg-[var(--theme-base)] min-h-screen">
      {/* LEGENDS HALL */}
      <div className="max-w-[100vw] overflow-hidden relative border-b border-white/10 pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-16 text-center"
          >
            <span className="text-[var(--theme-accent)] text-xs uppercase tracking-[0.3em] font-semibold mb-4 block">Hall of Heroes</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold uppercase tracking-[0.2em] text-white">
              Legends Hall
            </h2>
          </motion.div>
          <div className="flex gap-8 overflow-x-auto snap-x snap-mandatory pb-12 hide-scrollbar">
            {legends.map((legend, idx) => (
              <LegendStatue key={legend.id} char={legend} idx={idx} onClick={() => setSelectedChar(legend)} />
            ))}
          </div>
        </div>
      </div>

      {/* ALL CHARACTERS VAULT */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
           <div>
              <span className="text-[var(--theme-accent)] text-xs uppercase tracking-[0.3em] font-semibold mb-4 block">Complete Legacy</span>
              <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-[0.2em] text-white">
                Character Vault
              </h2>
           </div>
           
           <div className="flex flex-wrap gap-4 items-center">
              <select onChange={e => setFilterEra(e.target.value)} className="bg-black/50 border border-white/10 rounded-md px-4 py-2 text-white font-mono text-sm uppercase tracking-wider outline-none focus:border-[var(--theme-accent)]">
                 {uniqueEras.map(era => <option key={era} value={era}>{era}</option>)}
              </select>
              <select onChange={e => setFilterGenre(e.target.value)} className="bg-black/50 border border-white/10 rounded-md px-4 py-2 text-white font-mono text-sm uppercase tracking-wider outline-none focus:border-[var(--theme-accent)]">
                 {uniqueGenres.map(genre => <option key={genre} value={genre}>{genre}</option>)}
              </select>
           </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredVault.map((char, index) => (
            <CharacterCard key={char.id} char={char} index={index} onClick={() => setSelectedChar(char)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedChar && (
          <CharacterModal char={selectedChar} onClose={() => setSelectedChar(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function LegendStatue({ char, idx, onClick }: { char: CharacterInfo, idx: number, onClick: () => void, key?: string | number }) {
  const themeConfig = MOVIE_UNIVERSES[char.movieId]?.theme || MOVIE_UNIVERSES.home.theme;
  
  return (
    <motion.div 
      className="shrink-0 snap-center relative group cursor-pointer"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: idx * 0.1 }}
      onClick={onClick}
    >
      <div className="w-[300px] md:w-[400px] h-[500px] md:h-[600px] rounded-lg overflow-hidden relative border border-white/10 group-hover:border-[var(--statue-accent)] transition-colors duration-500" style={{ '--statue-accent': themeConfig.accent } as React.CSSProperties}>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-[var(--statue-bg)] opacity-30 group-hover:opacity-60 transition-opacity duration-700" style={{ '--statue-bg': themeConfig.surface } as React.CSSProperties} />
        
        {/* Holographic / Statuesque visual */}
        <div className="absolute inset-0 flex items-end justify-center pb-24 overflow-hidden pointer-events-none">
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent z-20" />
          
          {char.assets?.statue ? (
             <img src={char.assets.statue} alt={char.name} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" />
          ) : (
             <>
               <motion.div 
                 className="w-16 h-[80%] bg-gradient-to-t from-[var(--statue-accent)] to-transparent blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 delay-100" 
               />
               <h3 className="absolute inset-0 flex items-center justify-center text-[150px] font-bold font-heading uppercase text-white/5 -rotate-90 scale-150 tracking-tighter mix-blend-overlay opacity-50 group-hover:opacity-100 transition-opacity duration-700">
                  {char.name.split(' ')[0]}
               </h3>
             </>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 z-30 transform group-hover:translate-y-[-10px] transition-transform duration-500">
           <p className="text-[10px] font-mono uppercase tracking-[0.3em] mb-2" style={{ color: themeConfig.accent }}>Legendary Role • {char.movie}</p>
           <h3 className="text-3xl font-heading font-bold uppercase text-white break-words">{char.name}</h3>
        </div>

        {/* Hover Particle Vibe */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-0">
          <ParticleEffect theme={char.movieId} accentColor={themeConfig.accent} />
        </div>
      </div>
    </motion.div>
  );
}

function CharacterCard({ char, index, onClick }: { char: CharacterInfo, index: number, onClick: () => void, key?: string | number }) {
  const themeConfig = MOVIE_UNIVERSES[char.movieId]?.theme || MOVIE_UNIVERSES.home.theme;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
      onClick={onClick}
      className="group relative aspect-[3/4] rounded-sm overflow-hidden bg-black border border-white/5 cursor-pointer hover:border-[var(--card-accent)] transition-all duration-300 shadow-2xl"
      style={{ '--card-accent': themeConfig.accent, '--card-base': themeConfig.base } as React.CSSProperties}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black via-[#000000a0] to-transparent z-10 pointer-events-none" />
      
      {/* Background layer */}
      <div 
        className="absolute inset-0 bg-[var(--card-base)] opacity-20 group-hover:opacity-80 transition-opacity duration-700" 
      />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
         {char.assets?.portrait ? (
            <img src={char.assets.portrait} alt={char.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
         ) : (
            <>
               <div 
                 className="w-full h-full opacity-0 blur-2xl mix-blend-screen transition-opacity duration-500 group-hover:opacity-30 translate-y-12 group-hover:translate-y-0"
                 style={{ backgroundColor: 'var(--card-accent)' }}
               />
               <span 
                  className="text-6xl font-bold font-heading uppercase text-white/5 absolute origin-bottom -rotate-45 whitespace-nowrap tracking-widest scale-125 mix-blend-overlay group-hover:scale-110 transition-transform duration-700 pointer-events-none"
               >
                 {char.name}
               </span>
            </>
         )}
      </div>

      <div className="absolute top-0 right-0 p-4 z-20">
         <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-sm group-hover:border-[var(--card-accent)] group-hover:rotate-45 transition-all duration-500">
            <span className="text-white text-lg font-light group-hover:text-[var(--card-accent)] transition-colors duration-500">↗</span>
         </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--card-accent)' }}>{char.movie}</p>
        <h3 className="text-xl md:text-2xl font-bold font-heading uppercase tracking-wider mb-1 text-white leading-tight">{char.name}</h3>
        <div className="flex gap-2 items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 mt-2">
            <span className="text-xs font-mono text-gray-400 border border-gray-700 px-2 py-0.5 rounded-sm">{char.role}</span>
        </div>
      </div>
    </motion.div>
  );
}

function CharacterModal({ char, onClose }: { char: CharacterInfo, onClose: () => void }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const themeConfig = MOVIE_UNIVERSES[char.movieId]?.theme || MOVIE_UNIVERSES.home.theme;
  
  useEffect(() => {
     document.body.style.overflow = 'hidden';
     return () => { document.body.style.overflow = 'auto'; }
  }, []);

  const fallbackSkills = [
    { n: 'COMBAT / POWER', v: char.genre.includes('Action') ? 95 : 65 },
    { n: 'CHARISMA', v: 85 },
    { n: 'RESILIENCE', v: 90 },
  ];
  
  const charEvolution = char.details?.evolution || ['Origin', 'Conflict', 'Mythos'];
  const charTimeline = char.details?.timeline || ['First Appearance', 'The Inciting Incident', 'The Climax', 'Legacy Established'];
  const charSkills = char.details?.skills || fallbackSkills;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto"
    >
       <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose} />
       <div className="absolute inset-0 pointer-events-none" style={{ backgroundColor: themeConfig.base, opacity: 0.5 }} />
       <div className="absolute inset-0 pointer-events-none z-0">
          <ParticleEffect theme={char.movieId} accentColor={themeConfig.accent} />
       </div>

       <motion.div 
         initial={{ y: 50, scale: 0.95 }}
         animate={{ y: 0, scale: 1 }}
         exit={{ y: 50, scale: 0.95 }}
         transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
         className="relative z-10 w-full min-h-screen my-auto flex flex-col pt-24 pb-32 px-6 md:px-12"
       >
          <button 
             onClick={onClose}
             className="fixed top-8 right-8 z-50 w-12 h-12 rounded-full border border-white/20 bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/10 hover:scale-110 transition-all font-mono"
          >
             ✕
          </button>

          <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-16">
             {/* Left side / Abstract Visual */}
             <div className="w-full md:w-1/3 flex-shrink-0">
                <div className="aspect-[2/3] w-full border border-white/10 rounded-sm relative overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)]" style={{ background: `linear-gradient(to bottom, ${themeConfig.surface}, black)` }}>
                   <div className="absolute inset-0 mix-blend-overlay opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)' }} />
                   <div className="absolute inset-0 flex items-center justify-center">
                     {char.assets?.portrait ? (
                        <img src={char.assets.portrait} alt={char.name} className="w-full h-full object-cover opacity-90" />
                     ) : (
                        <span className="text-[180px] font-black uppercase text-white/5 -rotate-90">
                           {char.name.charAt(0)}
                        </span>
                     )}
                   </div>
                   <div className="absolute bottom-4 right-4 font-mono text-xs opacity-50 text-[var(--modal-accent)] z-10" style={{ '--modal-accent': themeConfig.accent } as React.CSSProperties}>ID: {char.id.toUpperCase()}</div>
                </div>
             </div>

             {/* Right side / Data */}
             <div className="w-full md:w-2/3 flex flex-col justify-center">
                <div className="mb-8">
                   <div className="flex gap-4 items-center mb-6">
                      <span className="px-3 py-1 font-mono text-xs border uppercase tracking-widest" style={{ borderColor: themeConfig.accent, color: themeConfig.accent }}>{char.movie}</span>
                      <span className="text-gray-400 font-mono text-xs uppercase tracking-widest">{char.era} Era</span>
                   </div>
                   <h1 className="text-5xl md:text-8xl font-heading font-bold uppercase tracking-wider text-white leading-none mb-4">{char.name}</h1>
                   <p className="text-2xl text-[var(--modal-accent)] font-serif italic mb-12" style={{ '--modal-accent': themeConfig.textSecondary } as React.CSSProperties}>"{char.theme}"</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12 border-t border-white/10 pt-12 transition-all">
                   {activeTab === 'Overview' && (
                      <>
                        <div>
                           <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-4">Identity / Role</h4>
                           <p className="text-lg text-white/80 font-light leading-relaxed">{char.role}</p>
                        </div>
                        <div>
                           <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-4">Universe Origin</h4>
                           <p className="text-lg text-white/80 font-light leading-relaxed">{MOVIE_UNIVERSES[char.movieId]?.description || 'A unique cinematic universe crafted with distinctive visual and narrative elements.'}</p>
                        </div>
                      </>
                   )}
                </div>

                {activeTab === 'Overview' && (
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-8">
                      {['Evolution', 'Gallery', 'Skills', 'Timeline'].map((category) => (
                         <div 
                            key={category} 
                            onClick={() => setActiveTab(category)}
                            className="group p-6 border border-white/5 rounded-sm bg-white/5 hover:bg-white/10 transition-all cursor-pointer text-center relative overflow-hidden"
                         >
                            <div className="absolute inset-x-0 bottom-0 h-1 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" style={{ backgroundColor: themeConfig.accent }} />
                            <span className="text-[var(--modal-accent)] text-lg mb-2 block" style={{ '--modal-accent': themeConfig.accent } as React.CSSProperties}>❖</span>
                            <h5 className="font-mono text-xs uppercase tracking-[0.2em] text-white opacity-80">{category}</h5>
                         </div>
                      ))}
                   </div>
                )}

                {activeTab === 'Evolution' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8 pb-8">
                     <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                        <button onClick={() => setActiveTab('Overview')} className="text-gray-400 hover:text-white transition-colors text-sm font-mono tracking-widest uppercase">← Back</button>
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--modal-accent)]" style={{ '--modal-accent': themeConfig.accent } as React.CSSProperties}>Character Evolution</h4>
                     </div>
                     <div className="flex justify-between items-center relative py-8">
                        <div className="absolute left-0 right-0 h-[1px] bg-white/10 top-1/2 -translate-y-1/2 -z-10" />
                        {charEvolution.slice(0,3).map((step, i) => (
                           <div key={step} className="flex flex-col items-center gap-4 relative">
                              <div className="w-16 h-16 rounded-full border border-white/20 bg-black flex items-center justify-center font-mono text-xs shadow-2xl relative">
                                 <div className="absolute inset-2 rounded-full opacity-30" style={{ backgroundColor: themeConfig.accent }} />
                                 <span className="relative z-10 text-white font-bold">0{i+1}</span>
                              </div>
                              <span className="text-xs font-mono tracking-widest text-white/70 uppercase absolute -bottom-6 whitespace-nowrap">{step}</span>
                           </div>
                        ))}
                     </div>
                  </motion.div>
                )}

                {activeTab === 'Gallery' && (() => {
                  const uiMovie = MOVIE_UNIVERSES[char.movieId];
                  const videoIds = uiMovie?.assets?.musicVideos || [];
                  const galleryImages = videoIds.slice(0, 6).map(id => `https://img.youtube.com/vi/${id}/mqdefault.jpg`);
                  if (galleryImages.length === 0 && char.assets?.portrait) {
                     galleryImages.push(char.assets.portrait);
                  }
                  
                  return (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8 pb-8">
                     <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                        <button onClick={() => setActiveTab('Overview')} className="text-gray-400 hover:text-white transition-colors text-sm font-mono tracking-widest uppercase">← Back</button>
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--modal-accent)]" style={{ '--modal-accent': themeConfig.accent } as React.CSSProperties}>Visual Gallery</h4>
                     </div>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {galleryImages.map((imgUrl, idx) => (
                           <div key={idx} className="aspect-square bg-white/5 border border-white/10 rounded-sm relative group overflow-hidden">
                              <div className="absolute inset-0 flex items-center justify-center text-white/10 font-mono text-xs uppercase z-0">Archive {idx+1}</div>
                              <img src={imgUrl} alt="Gallery" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-40 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-500 scale-110 group-hover:scale-100" />
                           </div>
                        ))}
                     </div>
                  </motion.div>
                  )
                })}

                {activeTab === 'Skills' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8 pb-8">
                     <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                        <button onClick={() => setActiveTab('Overview')} className="text-gray-400 hover:text-white transition-colors text-sm font-mono tracking-widest uppercase">← Back</button>
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--modal-accent)]" style={{ '--modal-accent': themeConfig.accent } as React.CSSProperties}>Tactical Skills</h4>
                     </div>
                     <div className="flex flex-col gap-6">
                        {charSkills.map((skill: any) => (
                           <div key={skill.n}>
                              <div className="flex justify-between text-xs font-mono mb-2 uppercase text-white/80 tracking-widest">
                                 <span>{skill.n}</span>
                                 <span style={{ color: themeConfig.accent }}>{skill.v}%</span>
                              </div>
                              <div className="h-1.5 bg-white/10 w-full rounded-full overflow-hidden">
                                 <motion.div 
                                   initial={{ width: 0 }}
                                   animate={{ width: `${skill.v}%` }}
                                   transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                                   className="h-full rounded-full shadow-[0_0_10px_currentColor] relative"
                                   style={{ backgroundColor: themeConfig.accent, color: themeConfig.accent }}
                                 >
                                    <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-r from-transparent to-white/50" />
                                 </motion.div>
                              </div>
                           </div>
                        ))}
                     </div>
                  </motion.div>
                )}

                {activeTab === 'Timeline' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-8 pb-8">
                     <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                        <button onClick={() => setActiveTab('Overview')} className="text-gray-400 hover:text-white transition-colors text-sm font-mono tracking-widest uppercase">← Back</button>
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--modal-accent)]" style={{ '--modal-accent': themeConfig.accent } as React.CSSProperties}>Chronological Events</h4>
                     </div>
                     <div className="flex flex-col gap-6 pt-2">
                        {charTimeline.slice(0, 4).map((event: string, i: number, arr: any[]) => (
                           <div key={event + i} className="flex gap-6 items-start relative pb-6 last:pb-0">
                              {i !== arr.length - 1 && <div className="absolute left-2 top-6 bottom-0 w-[1px] bg-white/10" />}
                              <div className="w-4 h-4 mt-1 rounded-full border border-black shrink-0 relative z-10 shadow-[0_0_15px_currentColor]" style={{ backgroundColor: themeConfig.accent, color: themeConfig.accent }} />
                              <div className="-mt-0.5">
                                <div className="text-white text-sm font-semibold uppercase tracking-wider mb-1">{event}</div>
                                <div className="text-white/40 text-[10px] font-mono uppercase tracking-[0.2em]">{char.movie} / {char.era} Era</div>
                              </div>
                           </div>
                        ))}
                     </div>
                  </motion.div>
                )}
             </div>
          </div>
       </motion.div>
    </motion.div>
  );
}

