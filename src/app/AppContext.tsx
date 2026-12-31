import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { LevelId, Locale } from '../data/content';

interface AppState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  level: LevelId;
  setLevel: (level: LevelId) => void;
  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;
  largeText: boolean;
  setLargeText: (value: boolean) => void;
}

const Context = createContext<AppState | null>(null);
export const LOCALE_STORAGE_KEY = 'ramez-locale';
function initialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === 'de' || saved === 'ar' ? saved : 'ar';
  } catch { return 'ar'; }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [level, setLevel] = useState<LevelId>('discover');
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.title = locale === 'ar' ? 'RAMEZ | رحلة الحروف' : 'RAMEZ | Buchstabenreise';
    try { window.localStorage.setItem(LOCALE_STORAGE_KEY, locale); } catch { /* storage unavailable: session-only */ }
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'full';
    document.documentElement.dataset.text = largeText ? 'large' : 'standard';
  }, [reducedMotion, largeText]);

  const value = useMemo<AppState>(() => ({
    locale, setLocale, level, setLevel, reducedMotion, setReducedMotion, largeText, setLargeText,
  }), [locale, level, reducedMotion, largeText]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useApp(): AppState {
  const value = useContext(Context);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}

export const copy = {
  ar: {
    skip: 'تخطَّ إلى المحتوى', home: 'الرئيسية', worlds: 'العوالم', adults: 'للكبار',
    tagline: 'رحلة الحروف العربية', language: 'Deutsch', levelLabel: 'اختر طريقك',
    settings: 'إعدادات الراحة', motion: 'حركة أقل', text: 'نص أكبر',
    footer: 'تعلّم عربي–ألماني للأطفال من 6 إلى 10 سنوات، بلا حسابات أطفال وبلا تتبّع.',
    privacy: 'الخصوصية بالتصميم', soon: 'يُبنى في مرحلة لاحقة', phase: 'المرحلة',
    explore: 'استكشف العالم', back: 'عودة إلى خريطة العوالم',
  },
  de: {
    skip: 'Zum Inhalt springen', home: 'Start', worlds: 'Welten', adults: 'Für Erwachsene',
    tagline: 'Die arabische Buchstabenreise', language: 'العربية', levelLabel: 'Wähle deinen Weg',
    settings: 'Komfort-Einstellungen', motion: 'Weniger Bewegung', text: 'Größerer Text',
    footer: 'Arabisch–Deutsch lernen für Kinder von 6 bis 10 Jahren, ohne Kinderkonten und ohne Tracking.',
    privacy: 'Datenschutz durch Design', soon: 'Entsteht in einer späteren Phase', phase: 'Phase',
    explore: 'Welt entdecken', back: 'Zurück zur Weltenkarte',
  },
} as const;
