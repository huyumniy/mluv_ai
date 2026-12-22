import { useEffect } from "react";
import styles from "./RegisterPage.module.css"
import { useNavigate } from "react-router";
import { Button } from "@/shared/ui/Button";
import googleImage from "../../shared/assets/images/googleImage.png";
import { RegisterForm } from "@/features/auth/RegisterForm";

export function RegisterPage() {
  const navigate = useNavigate()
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
          start learning
        </span>
        <h1>Create your MLUV account</h1>
        <span className={styles.subtitle}>Personal lessons, built around you.</span>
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
        <div className={styles.divider}>
          <hr />
          <span>or continue with email</span>
          <hr />
        </div>
        
      <RegisterForm/>
      </div>
    </div>
  )
}
