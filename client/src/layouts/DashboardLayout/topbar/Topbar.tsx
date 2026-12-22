import styles from "./Topbar.module.css";
import clsx from "clsx";
import { useAuth } from "@/features/auth/model/authContext";
import { Dropdown } from "@/shared/ui/Dropdown";
import { logout } from "@/features/auth/api/logout";
import { useNavigate } from "react-router";


interface TopbarProps {
  className?: string;
}

export function Topbar({ className }: TopbarProps) {
    const { user } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();

        navigate("/login", {
            replace: true,
        });
    }


    const profileSettings = [
        {
            id: "billing-portal",
            label: "Billing Portal",
            destructive: true,
            onClick: () => console.log("billing url")
        },
        {
            id: "change-avatar",
            label: "Change Avatar",
            destructive: true,
            onClick: () => console.log("change avatar")
        },
        {
            id: "logout",
            label: "Logout",
            destructive: true,
            onClick: handleLogout
        }
    ]

    return (
        <div className={clsx(styles.topbar, className)}>
            <div className={styles.searchbar} />

            <Dropdown
                align="right"
                items={profileSettings}
                trigger={
                    <div className={styles.profile}>
                        <img
                            className={clsx(
                                styles.container,
                                styles.avatar,
                            )}
                            src={user?.avatar_url}
                            alt="user avatar"
                        />

                        <span className={styles.username}>
                            {user?.username ?? "Your name"}
                        </span>
                    </div>
                }
            />
        </div>
    );
}