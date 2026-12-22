import { apiFetch } from "@/shared/api/apiFetch";

export type User = {
    id: number;
    username: string;
    email: string;
    avatar_url: string;
};

export async function getCurrentUser(): Promise<User> {
    const response = await apiFetch("/users/me", true);

    if (!response.ok) {
        throw new Error("Failed to get current user");
    }

    return response.json();
}