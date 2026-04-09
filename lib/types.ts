/* Portfolio Types */

export interface Breadcrumb {
  label: string;
  href: string;
}

export interface NavigationState {
  breadcrumbs: string[];
  currentPath: string;
}

export interface WebVitals {
  lcp?: number; // Largest Contentful Paint
  cls?: number; // Cumulative Layout Shift
  inp?: number; // Interaction to Next Paint (formerly FID)
  fcp?: number; // First Contentful Paint
  ttfb?: number; // Time to First Byte
}

export interface LighthouseMetrics {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  pwa: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  role: string;
  stack: string[];
  challenges: string[];
  outcomes: string[];
  lighthouseMetrics: LighthouseMetrics;
  liveUrl?: string;
  githubUrl?: string;
  year: number;
}

export interface PortfolioStore {
  /* Navigation */
  navigation: NavigationState;
  setBreadcrumbs: (breadcrumbs: string[]) => void;
  setCurrentPath: (path: string) => void;

  /* UI State */
  isCommandPaletteOpen: boolean;
  toggleCommandPalette: () => void;
  setCommandPaletteOpen: (open: boolean) => void;

  /* Performance */
  webVitals: WebVitals;
  updateWebVitals: (vitals: Partial<WebVitals>) => void;

  /* Theme */
  isDarkMode: boolean;
  toggleTheme: () => void;
}
