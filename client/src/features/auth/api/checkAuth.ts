export async function checkAuth(): Promise<boolean> {
    const response = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/refresh`,
        {
            method: "POST",
            credentials: "include",
        },
    );

    return response.ok;
}
