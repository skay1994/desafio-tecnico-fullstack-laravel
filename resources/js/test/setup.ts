import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

type ChangeListener = (event: MediaQueryListEvent) => void;

let matchMediaMatches = false;
const matchMediaChangeListeners = new Set<ChangeListener>();

export function mockMatchMedia(matches = false): void {
    matchMediaMatches = matches;
    matchMediaChangeListeners.clear();

    Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        writable: true,
        value: vi.fn((query: string) => ({
            matches: matchMediaMatches,
            media: query,
            onchange: null,
            addListener: vi.fn((listener: ChangeListener) =>
                matchMediaChangeListeners.add(listener),
            ),
            removeListener: vi.fn((listener: ChangeListener) =>
                matchMediaChangeListeners.delete(listener),
            ),
            addEventListener: vi.fn(
                (type: string, listener: EventListener | null) => {
                    if (type === 'change' && typeof listener === 'function') {
                        matchMediaChangeListeners.add(
                            listener as unknown as ChangeListener,
                        );
                    }
                },
            ),
            removeEventListener: vi.fn(
                (type: string, listener: EventListener | null) => {
                    if (type === 'change' && typeof listener === 'function') {
                        matchMediaChangeListeners.delete(
                            listener as unknown as ChangeListener,
                        );
                    }
                },
            ),
            dispatchEvent: vi.fn(),
        })),
    });
}

export function setSystemPrefersDark(matches: boolean): void {
    matchMediaMatches = matches;

    const event = {
        matches,
        media: '(prefers-color-scheme: dark)',
    } as MediaQueryListEvent;

    matchMediaChangeListeners.forEach((listener) => listener(event));
}

export function clearCookies(): void {
    document.cookie.split(';').forEach((cookie) => {
        const name = cookie.split('=')[0]?.trim();

        if (name) {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        }
    });
}

export function resetThemeState(): void {
    const themeWindow = window as Window & {
        __reembolsosThemeListenerCleanup?: () => void;
    };

    themeWindow.__reembolsosThemeListenerCleanup?.();
    window.localStorage.clear();
    clearCookies();
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.removeAttribute('style');
    mockMatchMedia(false);
}

class ResizeObserverMock implements ResizeObserver {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
}

class IntersectionObserverMock implements IntersectionObserver {
    readonly root = null;
    readonly rootMargin = '';
    readonly thresholds = [];

    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
    takeRecords(): IntersectionObserverEntry[] {
        return [];
    }
}

if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = ResizeObserverMock;
}

if (typeof globalThis.IntersectionObserver === 'undefined') {
    globalThis.IntersectionObserver = IntersectionObserverMock;
}

if (typeof Element.prototype.scrollIntoView !== 'function') {
    Element.prototype.scrollIntoView = vi.fn();
}

mockMatchMedia(false);

afterEach(() => {
    cleanup();
    resetThemeState();
});
