import { apiFetch } from "@/shared/api/apiFetch";
import { getErrorMessage } from "@/shared/api/getErrorMessage";

export type LoginCredentials = {
    username: string;
    password: string;
    rememberMe: boolean
};

export type LoginResponse = {
    access_token: string;
    token_type: "bearer";
};

export async function login(
    credentials: LoginCredentials,
): Promise<LoginResponse> {
    const body = new URLSearchParams();

    body.set("username", credentials.username);
    body.set("password", credentials.password);
    body.set("remember_me", String(credentials.rememberMe));

    const response = await apiFetch(
        `/auth/login`,
        true,
        {
            method: "POST",

            credentials: "include",

            headers: {
                "Content-Type":
                    "application/x-www-form-urlencoded",
            },

            body,
        },
    );

    if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw Object.assign(
        new Error(
            getErrorMessage(data, "Failed to sign in"),
        ),
        {
            status: response.status,
            code: data?.detail?.code,
            email: data?.detail?.email,
        },
    );
    }

    return response.json();
}
