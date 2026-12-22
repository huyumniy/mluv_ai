import { saveAccessToken } from "../model/tokenStorage";

let refreshPromise: Promise<string | null> | null = null;

export function refreshAccessToken(): Promise<string | null> {
    if (refreshPromise) {
        return refreshPromise;
    }

    refreshPromise = (async () => {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/auth/refresh`,
            {
                method: "POST",
                credentials: "include",
            },
        );

        if (response.status === 401) {
            return null;
        }

        if (!response.ok) {
            throw new Error("Failed to refresh access token");
        }

        const data = await response.json();

        saveAccessToken(data.access_token);

        return data.access_token as string;
    })().finally(() => {
        refreshPromise = null;
    });

    return refreshPromise;
}