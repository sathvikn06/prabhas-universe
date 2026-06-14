import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOVIE_UNIVERSES, MovieId } from '../data/movies';

interface ThemeContextType {
  activeUniverse: MovieId;
  setActiveUniverse: (id: MovieId) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cinemaModePlayerId: string | null;
  setCinemaModePlayerId: (id: string | null) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [activeUniverse, setActiveUniverse] = useState<MovieId>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [cinemaModePlayerId, setCinemaModePlayerId] = useState<string | null>(null);

  useEffect(() => {
    const theme = MOVIE_UNIVERSES[activeUniverse].theme;
    const root = document.documentElement;
    root.style.setProperty('--theme-base', theme.base);
    root.style.setProperty('--theme-surface', theme.surface);
    root.style.setProperty('--theme-accent', theme.accent);
    root.style.setProperty('--theme-text-primary', theme.textPrimary);
    root.style.setProperty('--theme-text-secondary', theme.textSecondary);
    root.style.setProperty('--theme-font', theme.font);
  }, [activeUniverse]);

  return (
    <ThemeContext.Provider value={{ activeUniverse, setActiveUniverse, searchQuery, setSearchQuery, cinemaModePlayerId, setCinemaModePlayerId }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
