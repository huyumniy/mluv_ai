import { useState, type FormEvent } from "react";

import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { useCooldown } from "@/shared/hooks/useCooldown";

import { resendVerification } from "./api/resendVerification";

import styles from "./ResendVerification.module.css";

interface ResendVerificationProps {
    email?: string;
    autoStart?: boolean;
}

export function ResendVerification({
    email: initialEmail,
    autoStart = false,
}: ResendVerificationProps) {
    const [email, setEmail] = useState(initialEmail ?? "");
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);
    const [error, setError] = useState("");

    const {
        isCoolingDown,
        secondsLeft,
        start,
    } = useCooldown(
        60_000,
        "resend-verification-cooldown",
        autoStart,
    );

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>,
    ) {
        event.preventDefault();

        const targetEmail = (initialEmail ?? email).trim();

        if (isCoolingDown || isLoading || !targetEmail) {
            return;
        }

        try {
            setIsLoading(true);
            setError("");
            setIsSent(false);

            await resendVerification(targetEmail);

            setIsSent(true);
            start();
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Failed to resend verification email",
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <form
            className={styles.form}
            onSubmit={handleSubmit}
        >
            {!initialEmail && (
                <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    autoComplete="email"
                    disabled={isLoading}
                    required
                />
            )}

            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}

            {isSent && (
                <p className={styles.success} role="status">
                    If your account requires verification,
                    you will receive a new email.
                </p>
            )}

            <Button
                className={styles.resendButton}
                variant="secondary"
                size="sm"
                type="submit"
                disabled={
                    isCoolingDown ||
                    isLoading ||
                    !(initialEmail ?? email).trim()
                }
            >
                {isLoading
                    ? "Sending..."
                    : isCoolingDown
                        ? `Resend email in ${secondsLeft}s`
                        : "Resend verification email"}
            </Button>
        </form>
    );
}