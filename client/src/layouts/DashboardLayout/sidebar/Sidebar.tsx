import { Button } from "@/shared/ui/Button";
import styles from "./Sidebar.module.css";
import { routes } from "@/app/config/routes";
import { Link } from "react-router";
import { useState } from "react";
import { HouseIcon } from "@/shared/assets/icons/HouseIcon";
import { PlusCircleIcon } from "@/shared/assets/icons/PlusCircleIcon";
import { BookOpenedIcon } from "@/shared/assets/icons/BookOpenedIcon";
import { SettingsIcon } from "@/shared/assets/icons/SettingsIcon";
import { ArrowLeftIcon } from "@/shared/assets/icons/ArrowLeftIcon";
import { ArrowRightIcon } from "@/shared/assets/icons/ArrowRightIcon";
import clsx from "clsx";

const pages = [
  {
    label: "Dashboard",
    icon: <HouseIcon className={styles.pageIcon} />,
    link: routes.dashboard,
  },
  {
    label: "Create Lesson",
    icon: <PlusCircleIcon className={styles.pageIcon} />,
    link: routes.createLesson,
  },
  {
    label: "Lessons",
    icon: <BookOpenedIcon className={styles.pageIcon} />,
    link: routes.lessons,
  },
  {
    label: "Settings",
    icon: <SettingsIcon className={styles.pageIcon} />,
    link: routes.settings,
  },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [isActivePage, setIsActivePage] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      data-active={isCollapsed}
      className={clsx(styles.sidebarWrapper, className)}
    >
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          {isCollapsed ? <img src="/images/logo-icon.png" alt="logo" /> : <img src="/images/logo-white.png" alt="logo" />}
        </div>
        <nav className={styles.content}>
          {pages.map((page, idx) => (
            <Link to={page.link}>
              <Button
                onClick={() => setIsActivePage(idx)}
                data-active={isActivePage === idx}
                leadingIcon={page.icon}
                size="lg"
                variant="ternary"
                className={styles.pageButton}
              >
                {isCollapsed ? null : page.label}
              </Button>
            </Link>
          ))}
        </nav>
      </aside>
      <Button
        size="sm"
        variant="primary"
        className={styles.collapseButton}
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? (
          <ArrowLeftIcon className={styles.collapseIcon} />
        ) : (
          <ArrowRightIcon className={styles.collapseIcon} />
        )}
      </Button>
    </div>
  );
}
