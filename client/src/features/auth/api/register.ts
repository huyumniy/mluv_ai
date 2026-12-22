import { apiFetch } from "@/shared/api/apiFetch";
import { getErrorMessage } from "@/shared/api/getErrorMessage";

export type RegisterCredentials = {
    username: string;
    email: string;
    password: string;
};


export async function register(
    credentials: RegisterCredentials,
) {
    const response = await apiFetch(
        "/auth/register",
        true,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify(credentials),
        },
    );

    if (!response.ok) {
        const data = await response
            .json()
            .catch(() => null);

        throw new Error(
            getErrorMessage(data, "Failed to create account"),
        );
    }

    return response.json();
}