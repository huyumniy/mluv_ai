import { Button } from "@/shared/ui/Button";
import styles from "./LoginPage.module.css";
import googleImage from "../../shared/assets/images/googleImage.png";

import { LoginForm } from "@/features/auth";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";

export function LoginPage() {
  const navigate = useNavigate()
  const [googleError, setGoogleError] = useState("");
  useEffect(() => {
    function handleGoogleAuth(event: MessageEvent) {
      if (event.origin !== window.location.origin) {
        return;
      }

      if (event.data?.type === "google-auth-success") {
        navigate("/dashboard", {
          replace: true,
        });
      }

      if (event.data?.type === "google-auth-success") {
        navigate("/dashboard", {
          replace: true,
        });
      }

      if (event.data?.type === "google-auth-failed") {
        setGoogleError("Google authentication failed");
      }
    }

    window.addEventListener(
      "message",
      handleGoogleAuth,
    );

    return () => {
      window.removeEventListener(
        "message",
        handleGoogleAuth,
      );
    };
  }, [navigate]);

  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <span className={styles.eyebrow}>
          welcome back
        </span>
        <h1>Continue learning</h1>
        <span className={styles.subtitle}>Your lessons are waiting</span>
        <Button 
          className={styles.googleButton} 
          variant="secondary"
          size="md"
          leadingIcon={
            <img src={googleImage} alt="google image"/>
          }
          onClick={() => {
              window.open(
                  `${import.meta.env.VITE_API_URL}/auth/google`,
                  "google-auth",
                  "width=500,height=650",
              );
          }}
          >
            Continue with Google
        </Button>
        {googleError && (
            <span className={styles.googleError}>
                {googleError}
            </span>
        )}
        <div className={styles.divider}>
          <hr />
          <span>or continue with email</span>
          <hr />
        </div>
        
      <LoginForm/>
      </div>
    </div>
  )
}
