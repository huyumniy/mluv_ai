import { Link } from "react-router";

import styles from "../VerifyEmailPage/VerificationPage.module.css";

export function ResetPasswordSuccessPage() {
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.successIcon}>
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <path d="m8 12 3 3 5-6" />
                    </svg>
                </div>

                <h2>Password successfully reset!</h2>

                <p>
                    Your password has been updated.
                    You can now sign in with your new password.
                </p>

                <Link
                    className={styles.primaryButton}
                    to="/login"
                >
                    Continue to sign in
                </Link>
            </div>
        </div>
    );
}