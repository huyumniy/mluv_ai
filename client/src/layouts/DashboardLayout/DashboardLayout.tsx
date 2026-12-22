import { Navigate, Outlet } from 'react-router'

import styles from "./DashboardLayout.module.css"
import { Sidebar } from './sidebar'
import { Bottombar } from './bottombar'
import { Miniplayer } from './miniplayer'
import { Topbar } from './topbar'
import { getAccessToken } from '@/features/auth/model/tokenStorage'
import { AuthProvider } from '@/features/auth/model/authContext'

export function DashboardLayout() {
  const token = getAccessToken();

    if (!token) {
      return (
        <Navigate
          to="/login"
          replace
        />
      );
    }

  return (
    <div className={styles.layout}>
      <AuthProvider>
        <Sidebar className={styles.desktopSidebar} />
        <Bottombar className={styles.mobileBottombar}/>
        <Miniplayer className={styles.miniplayer} />
        <main className={styles.main}>
          <Topbar className={styles.topbar} />
          <Outlet />
        </main>
      </AuthProvider>
    </div>
  )
}
