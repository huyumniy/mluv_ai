import { Link } from "react-router";
import styles from "./VerificationPage.module.css";
import { ResendVerification } from "@/features/auth";

export function VerificationFailedPage() {
    return (
        <div className={styles.main}>
            <div className={styles.container}>

                <div className={styles.errorIcon}>
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 9 6 6" />
                        <path d="m15 9-6 6" />
                    </svg>
                </div>

                <h2>Verification failed</h2>

                <p>
                    Your verification link may be invalid
                    or expired.
                </p>

                <ResendVerification />

                <Link
                    className={styles.primaryButton}
                    to="/login"
                >
                    Back to sign in
                </Link>

            </div>
        </div>
    );
}