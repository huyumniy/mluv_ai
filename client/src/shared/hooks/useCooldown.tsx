import { useEffect, useState, useCallback } from "react";

export function useCooldown(
    durationMs: number = 60_000,
    storageKey: string = "resend-verification-cooldown",
    autoStart: boolean = true,

) {
    const [remainingMs, setRemainingMs] = useState(0);

    const start = useCallback(() => {
        const target = Date.now() + durationMs;

        localStorage.setItem(storageKey, String(target));

        setRemainingMs(durationMs);
    }, [durationMs, storageKey]);

    useEffect(() => {
        const saved = localStorage.getItem(storageKey);

        if (saved === null && autoStart) {
            start();
        }

        const tick = () => {
            const endsAt = Number(
                localStorage.getItem(storageKey),
            );

            const left = Math.max(0, endsAt - Date.now());

            setRemainingMs(left);
        };

        tick();

        const id = setInterval(tick, 1000);

        return () => clearInterval(id);
    }, [storageKey, start, autoStart]);

    const secondsLeft = Math.ceil(remainingMs / 1000);
    const isCoolingDown = remainingMs > 0;

    return {
        isCoolingDown,
        remainingMs,
        secondsLeft,
        start,
    };
}