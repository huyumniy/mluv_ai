export function getErrorMessage(
    data: any,
    fallback: string = "Something went wrong",
): string {
    if (typeof data?.detail === "string") {
        return data.detail;
    }
    if (typeof data?.detail?.message === "string") {
    return data.detail.message;
}

    if (Array.isArray(data?.detail)) {
        return data.detail
            .map((error: any) => error.msg)
            .filter(Boolean)
            .join("\n") || fallback;
    }

    return fallback;
}
