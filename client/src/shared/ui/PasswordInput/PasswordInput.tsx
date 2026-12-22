import { useState } from "react";

import { EyeIcon } from "@/shared/assets/icons/EyeIcon";
import { EyeClosedIcon } from "@/shared/assets/icons/EyeClosedIcon";

import styles from "./PasswordInput.module.css";

type PasswordInputProps = {
    label: string;
    name: string;
    placeholder?: string;
    error?: string;
};

export function PasswordInput({
    label,
    name,
    placeholder,
    error,
    ...props
}: PasswordInputProps) {
    const [visible, setVisible] = useState(false);

    return (
        <div className={styles.field}>
            <label
                className={styles.label}
                htmlFor={name}
            >
                {label}
            </label>

            <div className={styles.inputWrapper}>
                <input
                    {...props}
                    id={name}
                    name={name}
                    type={visible ? "text" : "password"}
                    placeholder={placeholder}
                    autoComplete="current-password"
                    className={styles.input}
                />

                <button
                    type="button"
                    className={styles.visibilityButton}
                    onClick={() => setVisible((value) => !value)}
                    aria-label={
                        visible
                            ? "Hide password"
                            : "Show password"
                    }
                >
                    {visible
                        ? <EyeIcon />
                        : <EyeClosedIcon />
                    }
                </button>
            </div>

            {error && (
                <span className={styles.errorMessage}>
                    {error}
                </span>
            )}
        </div>
    );
}