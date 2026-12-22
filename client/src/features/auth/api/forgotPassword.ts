import { apiFetch } from "@/shared/api/apiFetch";
import { getErrorMessage } from "@/shared/api/getErrorMessage";

export async function forgotPassword(email: string) {
    const response = await apiFetch(
        "/auth/forgot-password",
        true,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email }),
        },
    );

    if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
            getErrorMessage(data, "Failed to send reset link"),
        );
    }
}