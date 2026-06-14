import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Navigation } from './Navigation';
import { Hero } from './Hero';
import { Journey } from './Journey';
import { Multiverse } from './Multiverse';
import { MovieDetail } from './MovieDetail';
import { CharacterVault } from './CharacterVault';
import { Awards } from './Awards';
import { Legacy } from './Legacy';
import { AnimatePresence, motion } from 'motion/react';

export function MainLayout() {
  const { activeUniverse, cinemaModePlayerId } = useTheme();

  return (
    <div className={`min-h-screen relative selection:bg-[var(--theme-accent)] selection:text-[var(--theme-base)] ${cinemaModePlayerId ? 'overflow-hidden' : ''}`}>
      <Navigation />
      
      <AnimatePresence mode="wait">
        {activeUniverse === 'home' ? (
          <motion.main
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <Hero />
            <Journey />
            <div id="movies" className="pt-24 pb-12">
              <Multiverse />
            </div>
            <CharacterVault />
            <Awards />
            <Legacy />
          </motion.main>
        ) : (
          <motion.main
            key={activeUniverse}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <MovieDetail />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
