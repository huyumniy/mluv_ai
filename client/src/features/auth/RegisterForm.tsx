import {
    type FormEvent,
    useState,
} from "react";

import { useNavigate, Link } from "react-router";

import { Input } from "@/shared/ui/Input";
import { PasswordInput } from "@/shared/ui/PasswordInput";
import { Button } from "@/shared/ui/Button";

import { register } from "./api/register";

import styles from "./Form.module.css";
import { validatePassword } from "./lib/validatePassword";

export function RegisterForm() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] =
        useState<string | null>(null);

    const [isLoading, setIsLoading] =
        useState(false);

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>,
    ) {
        event.preventDefault();

        setError(null);

        if (
            !username.trim() ||
            !email.trim() ||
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

            await register({
                username: username.trim(),
                email: email.trim(),
                password,
            });

            navigate("/verify-email", {
                replace: true,
                state: {
                    email: email.trim(),
                },
            });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Failed to create account",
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
            <Input
                label="Username"
                name="username"
                value={username}
                onChange={(event) =>
                    setUsername(event.target.value)
                }
                autoComplete="username"
                placeholder="Enter your username"
                disabled={isLoading}
            />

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
            />

            <PasswordInput
                label="Password"
                name="password"
                value={password}
                onChange={(event) =>
                    setPassword(event.target.value)
                }
                autoComplete="new-password"
                placeholder="Enter your password"
                disabled={isLoading}
            />

            <PasswordInput
                label="Confirm password"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(event) =>
                    setConfirmPassword(event.target.value)
                }
                autoComplete="new-password"
                placeholder="Repeat your password"
                disabled={isLoading}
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
                    ? "Creating account..."
                    : "Create account"}
            </Button>

            <div className={styles.action}>
                <span>
                    Already have an account?
                </span>

                <Link to="/login">
                    Sign in
                </Link>
            </div>
        </form>
    );
}