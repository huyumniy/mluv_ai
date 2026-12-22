import { getAccessToken } from "@/features/auth/model/tokenStorage";

export function apiFetch(
    path: string,
    auth: boolean,
    options: RequestInit = {},
) {
    const token = getAccessToken()
    return fetch(
        `${import.meta.env.VITE_API_URL}${path}`,
        {
            ...options,

            headers: {
                ...options.headers,

                ...(auth && token && {
                    Authorization: `Bearer ${token}`,
                }),
            },
        },
    );
}