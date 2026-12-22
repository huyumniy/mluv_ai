export const PASSWORD_MIN_LENGTH = 15;
export const PASSWORD_MAX_LENGTH = 128;

export function validatePassword(
    password: string,
    confirmPassword: string,
): string | null {
    const length = Array.from(password).length;

    if (length < PASSWORD_MIN_LENGTH) {
        return `Password must contain at least ${PASSWORD_MIN_LENGTH} characters`;
    }

    if (length > PASSWORD_MAX_LENGTH) {
        return `Password cannot exceed ${PASSWORD_MAX_LENGTH} characters`;
    }

    if (password !== confirmPassword) {
        return "Passwords do not match";
    }

    return null;
}