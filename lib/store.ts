import { create } from 'zustand';
import { PortfolioStore, WebVitals } from './types';

const initialWebVitals: WebVitals = {
  lcp: undefined,
  cls: undefined,
  inp: undefined,
  fcp: undefined,
  ttfb: undefined,
};

export const usePortfolioStore = create<PortfolioStore>((set) => ({
  /* Navigation */
  navigation: {
    breadcrumbs: ['nasif-hasan'],
    currentPath: '/',
  },
  setBreadcrumbs: (breadcrumbs: string[]) =>
    set((state) => ({
      navigation: { ...state.navigation, breadcrumbs },
    })),
  setCurrentPath: (path: string) =>
    set((state) => ({
      navigation: { ...state.navigation, currentPath: path },
    })),

  /* UI State */
  isCommandPaletteOpen: false,
  toggleCommandPalette: () =>
    set((state) => ({
      isCommandPaletteOpen: !state.isCommandPaletteOpen,
    })),
  setCommandPaletteOpen: (open: boolean) =>
    set({ isCommandPaletteOpen: open }),

  /* Performance */
  webVitals: initialWebVitals,
  updateWebVitals: (vitals: Partial<WebVitals>) =>
    set((state) => ({
      webVitals: { ...state.webVitals, ...vitals },
    })),

  /* Theme */
  isDarkMode: true,
  toggleTheme: () =>
    set((state) => ({
      isDarkMode: !state.isDarkMode,
    })),
}));
