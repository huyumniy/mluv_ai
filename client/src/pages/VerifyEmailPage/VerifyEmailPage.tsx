import { useLocation, Link } from "react-router";

import styles from "./VerificationPage.module.css";
import { ResendVerification } from "@/features/auth/ResendVerification";

export function VerifyEmailPage() {
    const location = useLocation();
    
    const email = location.state?.email;

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.icon}>
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M22 10V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10" />
                        <path d="m22 6-10 7L2 6" />
                        <path d="m16 18 2 2 4-4" />
                    </svg>
                </div>

                <span className={styles.eyebrow}>
                    Email verification
                </span>

                <h1>
                    {email
                        ? "Check your email"
                        : "Verify your email"}
                </h1>

                <p className={styles.subtitle}>
                    We've sent a verification link to your
                    email address.
                </p>

                {email && (
                    <div className={styles.email}>
                        {email}
                    </div>
                )}

                <p className={styles.description}>
                    Open the link in your inbox to activate
                    your account and start learning with Mluv.
                </p>

                <Link
                    className={styles.primaryLink}
                    to="/login"
                >
                    Back to sign in
                </Link>

                <div className={styles.help}>
                    <span>Didn't receive an email?</span>

                    <p>
                        Check your spam or junk folder.
                    </p>

                    <ResendVerification
                        email={email}
                        autoStart={!!email}
                    />
                </div>
            </div>
        </div>
    );
}