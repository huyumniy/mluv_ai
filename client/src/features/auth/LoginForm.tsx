import {
    type FormEvent,
    useState,
} from "react";

import { useNavigate } from "react-router";

import { Input } from "@/shared/ui/Input";
import { PasswordInput } from "@/shared/ui/PasswordInput";
import { login } from "./api/login";

import styles from "./Form.module.css";
import { Button } from "@/shared/ui/Button";
import { saveAccessToken } from "./model/tokenStorage";
import { Link } from "react-router";

export function LoginForm() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);


    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError(null);

        if (!username.trim() || !password) {
            setError("Enter your username and password");
            return;
        }

        try {
            setIsLoading(true);

            const data = await login({
                username: username.trim(),
                password,
                rememberMe,
            });

            saveAccessToken(data.access_token);

            navigate("/dashboard", {
                replace: true,
            });
        } catch (error) {
            if (
                error instanceof Error &&
                "code" in error &&
                error.code === "EMAIL_NOT_VERIFIED"
            ) {
                navigate("/verify-email", {
                    replace: true,
                    state: {
                        email: "email" in error ? error.email : undefined,
                    },
                });

                return;
            }

            setError(
                error instanceof Error
                    ? error.message
                    : "Failed to sign in",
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

            <PasswordInput
                label="Password"
                name="password"
                value={password}
                onChange={(event) =>
                    setPassword(event.target.value)
                }
                autoComplete="current-password"
                placeholder="Enter your password"
                disabled={isLoading}
            />

            {error && (
                <div className={styles.formError}>
                    {error}
                </div>
            )}

            <div className={styles.actions}>
                <div className={styles.rememberMe}>
                    <input
                        type="checkbox"
                        checked={rememberMe}
                        id="remember-me"
                        onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <label htmlFor="remember-me">Remember Me</label>
                </div>

                <Link to="/forgot-password">
                    Forgot password?
                </Link>

            </div>

            <Button
                className={styles.signButton}
                variant="primary"
                size="md"
                type="submit"
                disabled={isLoading}
            >
                {isLoading
                    ? "Signing in..."
                    : "Sign in"}
            </Button>

            <div className={styles.action}>
                <span>New to Mluv?</span>
                <Link to="/register">
                    Create Account
                </Link>
            </div>
        </form>
    );
}