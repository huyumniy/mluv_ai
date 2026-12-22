import { apiFetch } from "@/shared/api/apiFetch";
import { removeAccessToken } from "../model/tokenStorage";

export async function logout() {
    const response = await apiFetch(
        `/auth/logout`,
        false,
        {
            method: "POST",
            credentials: "include",
        },
    );

    removeAccessToken()
    
    return response.ok;
}
