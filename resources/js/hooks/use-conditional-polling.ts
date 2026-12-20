import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type Options = {
    only?: string[];
    intervalMs?: number;
};

export type ConditionalPollingState = {
    isPolling: boolean;
    lastUpdatedAt: Date | null;
};

export function useConditionalPolling(
    active: boolean,
    { only, intervalMs = 5000 }: Options = {},
): ConditionalPollingState {
    const [isVisible, setIsVisible] = useState<boolean>(() => {
        if (typeof document === 'undefined') {
            return true;
        }

        return !document.hidden;
    });
    const [lastUpdatedAt, setLastUpdatedAt] = useState<Date | null>(null);
    const onlyKey = only?.join(',') ?? '';
    const hasOnly = only !== undefined;

    useEffect(() => {
        if (typeof document === 'undefined') {
            return;
        }

        const handleVisibilityChange = () => {
            setIsVisible(!document.hidden);
        };

        handleVisibilityChange();
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            document.removeEventListener(
                'visibilitychange',
                handleVisibilityChange,
            );
        };
    }, []);

    useEffect(() => {
        if (!active || !isVisible) {
            return;
        }

        const intervalId = window.setInterval(() => {
            if (document.hidden) {
                return;
            }

            let onlyValues: string[] | undefined;

            if (hasOnly) {
                onlyValues = onlyKey === '' ? [] : onlyKey.split(',');
            }

            router.reload({
                only: onlyValues,
                onSuccess: () => {
                    setLastUpdatedAt(new Date());
                },
            });
        }, intervalMs);

        return () => {
            window.clearInterval(intervalId);
            setLastUpdatedAt(null);
        };
    }, [active, isVisible, intervalMs, onlyKey, hasOnly]);

    return {
        isPolling: active && isVisible,
        lastUpdatedAt,
    };
}

export default useConditionalPolling;
