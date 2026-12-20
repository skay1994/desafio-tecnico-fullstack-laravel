import { useSyncExternalStore } from 'react';

export type ResolvedAppearance = 'light' | 'dark';
export type Appearance = ResolvedAppearance | 'system';

export type UseAppearanceReturn = {
    readonly appearance: Appearance;
    readonly resolvedAppearance: ResolvedAppearance;
    readonly updateAppearance: (mode: Appearance) => void;
};

const APPEARANCE_STORAGE_KEY = 'appearance';
const DEFAULT_APPEARANCE: Appearance = 'dark';
const APPEARANCE_VALUES: Appearance[] = ['light', 'dark', 'system'];

const listeners = new Set<() => void>();
let currentAppearance: Appearance = DEFAULT_APPEARANCE;

const prefersDark = (): boolean => {
    if (typeof window === 'undefined') {
        return true;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const parseAppearance = (
    value: string | null | undefined,
): Appearance | null => {
    if (value && APPEARANCE_VALUES.includes(value as Appearance)) {
        return value as Appearance;
    }

    return null;
};

const readCookie = (name: string): string | null => {
    if (typeof document === 'undefined') {
        return null;
    }

    const cookie = document.cookie
        .split('; ')
        .find((item) => item.startsWith(`${name}=`));

    return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : null;
};

const setCookie = (name: string, value: string, days = 365): void => {
    if (typeof document === 'undefined') {
        return;
    }

    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
};

const readLocalStorage = (): string | null => {
    if (typeof window === 'undefined') {
        return null;
    }

    try {
        return window.localStorage.getItem(APPEARANCE_STORAGE_KEY);
    } catch {
        return null;
    }
};

const writeLocalStorage = (value: Appearance): void => {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        window.localStorage.setItem(APPEARANCE_STORAGE_KEY, value);
    } catch {
        // Storage can be unavailable in private browsing or locked-down contexts.
    }
};

const getStoredAppearance = (): Appearance => {
    if (typeof window === 'undefined') {
        return DEFAULT_APPEARANCE;
    }

    return (
        parseAppearance(readLocalStorage()) ??
        parseAppearance(readCookie(APPEARANCE_STORAGE_KEY)) ??
        DEFAULT_APPEARANCE
    );
};

const isDarkMode = (appearance: Appearance): boolean => {
    return appearance === 'dark' || (appearance === 'system' && prefersDark());
};

const applyTheme = (appearance: Appearance): void => {
    if (typeof document === 'undefined') {
        return;
    }

    const isDark = isDarkMode(appearance);

    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
};

const subscribe = (callback: () => void) => {
    listeners.add(callback);

    return () => listeners.delete(callback);
};

const notify = (): void => listeners.forEach((listener) => listener());

const mediaQuery = (): MediaQueryList | null => {
    if (typeof window === 'undefined') {
        return null;
    }

    return window.matchMedia('(prefers-color-scheme: dark)');
};

const handleSystemThemeChange = (): void => applyTheme(currentAppearance);

const handleStorageChange = (event: StorageEvent): void => {
    if (event.key !== APPEARANCE_STORAGE_KEY) {
        return;
    }

    const next = parseAppearance(event.newValue) ?? DEFAULT_APPEARANCE;

    currentAppearance = next;
    applyTheme(next);
    setCookie(APPEARANCE_STORAGE_KEY, next);
    notify();
};

export function initializeTheme(): void {
    if (typeof window === 'undefined') {
        return;
    }

    const initial = getStoredAppearance();

    currentAppearance = initial;
    writeLocalStorage(initial);
    setCookie(APPEARANCE_STORAGE_KEY, initial);
    applyTheme(initial);
    notify();

    // Set up system theme change listener
    mediaQuery()?.addEventListener('change', handleSystemThemeChange);

    // Keep tabs in sync
    window.addEventListener('storage', handleStorageChange);
}

export function useAppearance(): UseAppearanceReturn {
    const appearance: Appearance = useSyncExternalStore(
        subscribe,
        () => currentAppearance,
        () => DEFAULT_APPEARANCE,
    );

    const resolvedAppearance: ResolvedAppearance = isDarkMode(appearance)
        ? 'dark'
        : 'light';

    const updateAppearance = (mode: Appearance): void => {
        currentAppearance = mode;

        // Store in localStorage for client-side persistence...
        writeLocalStorage(mode);

        // Store in cookie for SSR...
        setCookie(APPEARANCE_STORAGE_KEY, mode);

        applyTheme(mode);
        notify();
    };

    return { appearance, resolvedAppearance, updateAppearance } as const;
}
