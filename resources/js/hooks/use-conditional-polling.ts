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

            router.reload({
                only,
                onSuccess: () => {
                    setLastUpdatedAt(new Date());
                },
            });
        }, intervalMs);

        return () => {
            window.clearInterval(intervalId);
        };
    }, [active, isVisible, intervalMs, only]);

    return {
        isPolling: active && isVisible,
        lastUpdatedAt,
    };
}

export default useConditionalPolling;
