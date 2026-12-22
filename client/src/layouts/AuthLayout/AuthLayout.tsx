import styles from "./AuthLayout.module.css"
import { Outlet, Navigate } from "react-router"
import { getAccessToken } from "@/features/auth/model/tokenStorage";
import { AuthProvider } from "@/features/auth/model/authContext";


export function AuthLayout() {
  const token = getAccessToken();

    if (token) {
      return (
        <Navigate
          to="/dashboard"
          replace
        />
      );
    }
  
  return (
    <main className={styles.authPage}>
      <header className={styles.authHeader}>
        <img
          className={styles.authLogo}
          src="images/logo.png"
          alt="Mluv"
        />
      </header>

      <section className={styles.authContent}>
        <AuthProvider>
            <Outlet />
        </AuthProvider>
      </section>
    </main>
  );
}
