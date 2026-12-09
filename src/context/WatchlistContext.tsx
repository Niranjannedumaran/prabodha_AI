import React, { createContext, useContext, useEffect, useState } from 'react';

export interface SessionItem {
  id: string;
  title: string;
  category: string;
  level: 'Foundational' | 'Intermediate' | 'Advanced' | 'Mastery';
  duration: string;
  instructor: string;
  instructorRole: string;
  rating: number;
  studentsCount: string;
  thumbnail: string;
  isLive?: boolean;
  startDate?: string;
  tags: string[];
  description: string;
}

interface WatchlistContextType {
  watchlist: SessionItem[];
  addToWatchlist: (item: SessionItem) => void;
  removeFromWatchlist: (id: string) => void;
  isInWatchlist: (id: string) => boolean;
  toggleWatchlist: (item: SessionItem) => void;
  count: number;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export const WatchlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [watchlist, setWatchlist] = useState<SessionItem[]>(() => {
    try {
      const saved = localStorage.getItem('prabodha-watchlist');
      if (saved) return JSON.parse(saved);
    } catch {
      localStorage.removeItem('prabodha-watchlist');
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('prabodha-watchlist', JSON.stringify(watchlist));
    } catch (e) {
      console.error(e);
    }
  }, [watchlist]);

  const addToWatchlist = (item: SessionItem) => {
    setWatchlist((prev) => (prev.some((i) => i.id === item.id) ? prev : [...prev, item]));
  };

  const removeFromWatchlist = (id: string) => {
    setWatchlist((prev) => prev.filter((i) => i.id !== id));
  };

  const isInWatchlist = (id: string) => watchlist.some((i) => i.id === id);

  const toggleWatchlist = (item: SessionItem) => {
    if (isInWatchlist(item.id)) {
      removeFromWatchlist(item.id);
    } else {
      addToWatchlist(item);
    }
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        toggleWatchlist,
        count: watchlist.length,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return context;
};

