import { useState } from "react";
import { Link, useSearchParams } from "react-router";

import { ResetPasswordForm } from "@/features/auth/ResetPasswordForm";

import styles from "./ResetPassword.module.css";

export function ResetPasswordPage() {
    const [searchParams] = useSearchParams();
    const [isInvalid, setIsInvalid] = useState(false);

    const token = searchParams.get("token");
    const isValid = !!token && !isInvalid;

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div
                    className={`${styles.icon} ${
                        !isValid ? styles.errorIcon : ""
                    }`}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        {isValid ? (
                            <>
                                <rect
                                    x="3"
                                    y="11"
                                    width="18"
                                    height="11"
                                    rx="2"
                                />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                <path d="M12 15v3" />
                            </>
                        ) : (
                            <>
                                <circle cx="12" cy="12" r="10" />
                                <path d="m15 9-6 6M9 9l6 6" />
                            </>
                        )}
                    </svg>
                </div>

                <span className={styles.eyebrow}>
                    Password recovery
                </span>

                {isValid && token ? (
                    <>
                        <h1>Choose a new password</h1>

                        <p className={styles.subtitle}>
                            Create a secure password for your
                            Mluv account.
                        </p>

                        <ResetPasswordForm
                            token={token}
                            onInvalidToken={() => setIsInvalid(true)}
                        />
                    </>
                ) : (
                    <>
                        <h1>Invalid reset link</h1>

                        <p className={styles.subtitle}>
                            This password reset link is invalid,
                            expired or has already been used.
                        </p>

                        <div className={styles.notice}>
                            <strong>What happened?</strong>

                            <p>
                                For your security, password reset
                                links are temporary and can only
                                be used once.
                            </p>
                        </div>

                        <Link
                            className={styles.primaryLink}
                            to="/forgot-password"
                        >
                            Request a new link
                        </Link>
                    </>
                )}

                <Link
                    className={styles.backLink}
                    to="/login"
                >
                    <span aria-hidden="true">←</span>
                    Back to sign in
                </Link>
            </div>
        </div>
    );
}