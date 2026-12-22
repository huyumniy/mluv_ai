import { useState, type FormEvent } from "react";
import { Link } from "react-router";

import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";

import { forgotPassword } from "@/features/auth/api/forgotPassword";

import styles from "./ForgotPassword.module.css";

export function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>,
    ) {
        event.preventDefault();

        setError("");

        if (!email.trim() || isLoading) {
            return;
        }

        try {
            setIsLoading(true);

            await forgotPassword(email.trim());

            setIsSent(true);
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong",
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                {isSent ? (
                    <>
                        <span className={styles.eyebrow}>
                            Password recovery
                        </span>

                        <h1>Check your email</h1>

                        <p className={styles.subtitle}>
                            If an account exists for this email,
                            you'll receive a password reset link.
                        </p>

                        <span className={styles.email}>
                            {email}
                        </span>

                        <p className={styles.hint}>
                            Can't find the email?
                            Check your spam folder.
                        </p>

                        <Link
                            to="/login"
                            className={styles.primaryLink}
                        >
                            Back to sign in
                        </Link>
                    </>
                ) : (
                    <>
                        <span className={styles.eyebrow}>
                            Password recovery
                        </span>

                        <h1>Forgot your password?</h1>

                        <p className={styles.subtitle}>
                            Enter your email and we'll send
                            you a link to reset your password.
                        </p>

                        <form
                            className={styles.form}
                            onSubmit={handleSubmit}
                        >
                            <Input
                                label="Email"
                                name="email"
                                type="email"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                autoComplete="email"
                                placeholder="name@example.com"
                                disabled={isLoading}
                                required
                            />

                            {error && (
                                <span
                                    className={styles.error}
                                    role="alert"
                                >
                                    {error}
                                </span>
                            )}

                            <Button
                                variant="primary"
                                size="md"
                                type="submit"
                                disabled={isLoading}
                            >
                                {isLoading
                                    ? "Sending..."
                                    : "Send reset link"}
                            </Button>
                        </form>

                        <Link
                            to="/login"
                            className={styles.backLink}
                        >
                            Back to sign in
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
}