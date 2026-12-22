import type { ComponentPropsWithoutRef } from "react";
import styles from "./Input.module.css";

type InputProps = ComponentPropsWithoutRef<"input"> & {
    label: string;
    error?: string;
    isHidden?: boolean;
};

export function Input({
    label,
    error,
    id,
    className,
    ...props
}: InputProps) {
    const inputId = id ?? props.name;

    return (
        <div className={styles.field}>
            <label
                className={styles.label}
                htmlFor={inputId}
            >
                {label}
            </label>

            <input
                {...props}
                id={inputId}
                className={[
                    styles.input,
                    error ? styles.error : "",
                    className ?? "",
                ].join(" ")}
            />

            {error && (
                <span className={styles.errorMessage}>
                    {error}
                </span>
            )}
        </div>
    );
}