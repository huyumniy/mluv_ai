import { useEffect, useRef } from "react";

import { saveAccessToken } from "@/features/auth/model/tokenStorage";

export function GoogleCallbackPage() {
    const isStarted = useRef(false);

    useEffect(() => {
        if (isStarted.current) return;

        isStarted.current = true;

        async function finishAuth() {
            try {
                const status = new URLSearchParams(
                    window.location.search,
                ).get("status");

                if (status !== "success") {
                    throw new Error("Google authentication failed");
                }

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/auth/refresh`,
                    {
                        method: "POST",
                        credentials: "include",
                    },
                );

                if (!response.ok) {
                    throw new Error("Failed to refresh token");
                }

                const data = await response.json();

                saveAccessToken(data.access_token);

                window.opener?.postMessage(
                    { type: "google-auth-success" },
                    window.location.origin,
                );
            } catch {
                window.opener?.postMessage(
                    { type: "google-auth-failed" },
                    window.location.origin,
                );
            } finally {
                window.close();
            }
        }

        finishAuth();
    }, []);

    return null;
}