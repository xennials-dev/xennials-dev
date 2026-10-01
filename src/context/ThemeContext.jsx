import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export const THEME_VERSIONS = [
  {
    id: 'default',
    key: 'indigo',
    name: 'Version 1: Sovereign Indigo',
    color: '#6366f1',
    dotClass: 'bg-indigo-500',
    ringClass: 'ring-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.65)]',
    description: 'Deep sapphire & sovereign cyber mesh infrastructure'
  },
  {
    id: 'emerald',
    key: 'emerald',
    name: 'Version 2: Matrix Emerald',
    color: '#10b981',
    dotClass: 'bg-emerald-500',
    ringClass: 'ring-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.65)]',
    description: 'High-tech terminal green & zero-knowledge security'
  },
  {
    id: 'amber',
    key: 'amber',
    name: 'Version 3: Prestige Gold Sovereign (Current)',
    color: '#f59e0b',
    dotClass: 'bg-amber-500',
    ringClass: 'ring-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.75)]',
    description: 'Executive gold prestige & luxury autonomous fleet'
  },
  {
    id: 'purple',
    key: 'purple',
    name: 'Version 4: Cyber Violet Neon',
    color: '#a855f7',
    dotClass: 'bg-purple-500',
    ringClass: 'ring-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.65)]',
    description: 'Ultra-violet cyber synthwave & autonomous swarm'
  }
];

const ROTATION_ORDER = ['amber', 'default', 'emerald', 'purple'];

const normalizeThemeKey = (rawKey) => {
  if (!rawKey) return null;
  const k = String(rawKey).toLowerCase().trim();
  if (k === '1' || k === 'blue' || k === 'indigo' || k === 'default') return 'default';
  if (k === '2' || k === 'green' || k === 'emerald') return 'emerald';
  if (k === '3' || k === 'gold' || k === 'amber' || k === 'yellow') return 'amber';
  if (k === '4' || k === 'purple' || k === 'violet') return 'purple';
  return null;
};

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState(() => {
    if (typeof window === 'undefined') return 'amber';

    // 1. Check direct URL query param (?v=..., ?theme=..., ?version=...)
    try {
      const params = new URLSearchParams(window.location.search);
      const urlVersion = params.get('v') || params.get('version') || params.get('theme');
      const normalizedUrl = normalizeThemeKey(urlVersion);
      if (normalizedUrl) {
        sessionStorage.setItem('xennials_manual_version', normalizedUrl);
        return normalizedUrl;
      }
    } catch {
      // URL parsing fallback
    }

    // 2. Check if user manually picked a version during this session
    try {
      const manual = sessionStorage.getItem('xennials_manual_version');
      if (manual && normalizeThemeKey(manual)) {
        return normalizeThemeKey(manual);
      }
    } catch {
      // Storage fallback
    }

    // 3. Auto-rotation on fresh visits across the 4 versions
    try {
      const hasRotatedThisSession = sessionStorage.getItem('xennials_session_rotated');
      if (!hasRotatedThisSession) {
        const lastIdxStr = localStorage.getItem('xennials_rotation_idx');
        const lastIdx = lastIdxStr !== null ? parseInt(lastIdxStr, 10) : -1;
        const nextIdx = (lastIdx + 1) % ROTATION_ORDER.length;
        localStorage.setItem('xennials_rotation_idx', nextIdx.toString());
        sessionStorage.setItem('xennials_session_rotated', 'true');
        return ROTATION_ORDER[nextIdx];
      }
    } catch {
      // Storage fallback
    }

    // Default fallback to signature Amber Gold
    return localStorage.getItem('xennials-theme') || 'amber';
  });

  // Apply theme attributes to DOM
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.setAttribute('data-theme', currentTheme);
      document.documentElement.setAttribute('data-theme', currentTheme);
      try {
        localStorage.setItem('xennials-theme', currentTheme);
      } catch {
        // Safe storage write
      }
    }
  }, [currentTheme]);

  // Switch version programmatically or via circle click
  const switchVersion = useCallback((rawTheme, updateUrl = true) => {
    const validTheme = normalizeThemeKey(rawTheme) || 'amber';
    setCurrentTheme(validTheme);
    try {
      sessionStorage.setItem('xennials_manual_version', validTheme);
      if (updateUrl && typeof window !== 'undefined' && window.history) {
        const url = new URL(window.location.href);
        const aliasMap = { default: 'indigo', emerald: 'emerald', amber: 'gold', purple: 'purple' };
        url.searchParams.set('v', aliasMap[validTheme] || validTheme);
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // History fallback
    }
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        theme: currentTheme,
        setTheme: switchVersion,
        switchVersion,
        handleThemeChange: switchVersion,
        versions: THEME_VERSIONS,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
