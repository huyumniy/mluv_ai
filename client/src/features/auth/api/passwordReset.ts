import { apiFetch } from "@/shared/api/apiFetch";
import { getErrorMessage } from "@/shared/api/getErrorMessage";

export interface passwordResetProps {
    token?: string;
    password: string
}

export async function passwordReset({ password, token}: passwordResetProps) {
    const response = await apiFetch(
        "/auth/reset-password",
        false,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ token, "new_password": password }),
        },
    );

    if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw Object.assign(
            new Error(
                getErrorMessage(data, "Failed to reset password"),
            ),
            {
                status: response.status,
            },
        );
    }
}