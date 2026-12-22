import {
    type FormEvent,
    useState,
} from "react";

import { useNavigate } from "react-router";

import { PasswordInput } from "@/shared/ui/PasswordInput";
import { passwordReset } from "./api/passwordReset";

import styles from "./Form.module.css";
import { Button } from "@/shared/ui/Button";
import { Link } from "react-router";
import { validatePassword } from "./lib/validatePassword";

interface ResetPasswordFormProps {
    token: string | null;
    onInvalidToken?: () => void;
}

export function ResetPasswordForm({token, onInvalidToken,}: ResetPasswordFormProps) {
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);


    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError(null);

        if (
            !password ||
            !confirmPassword
        ) {
            setError("Fill in all fields");
            return;
        }

        if (password.length < 15) {
            setError("Password must contain at least 15 characters");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        const validationError = validatePassword(
            password,
            confirmPassword,
        );

        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setIsLoading(true);

            await passwordReset({
                token,
                password
            });

            navigate("/reset-password/success", {
                replace: true,
            });
        } catch (error) {
            console.log("Reset password error:", error);

            if (
                error instanceof Error &&
                "status" in error &&
                error.status === 401
            ) {
                onInvalidToken();
                return;
            }

            setError(
                error instanceof Error
                    ? error.message
                    : "Failed to reset password"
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
            <PasswordInput
                label="New password"
                name="password"
                value={password}
                onChange={(event) =>
                    setPassword(event.target.value)
                }
                autoComplete="new-password"
                placeholder="Enter your new password"
                disabled={isLoading}
                required
            />

            <PasswordInput
                label="Confirm password"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(event) =>
                    setConfirmPassword(event.target.value)
                }
                autoComplete="new-password"
                placeholder="Confirm your new password"
                disabled={isLoading}
                required
            />

            {error && (
                <div className={styles.formError}>
                    {error}
                </div>
            )}


            <Button
                className={styles.signButton}
                variant="primary"
                size="md"
                type="submit"
                disabled={isLoading}
            >
                {isLoading
                    ? "Resetting password..."
                    : "Reset password"}
            </Button>

            <div className={styles.action}>
                <span>Remember your password?</span>
                <Link to="/login">
                    Sign In
                </Link>
            </div>

            <div className={styles.action}>
                <Link to="/forgot-password">
                    Request a new reset link
                </Link>
            </div>
        </form>
    );
}