import { createBrowserRouter } from "react-router";

import { AuthLayout } from "@/layouts/AuthLayout";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { LandingLayout } from "@/layouts/LandingLayout";

import { BillingPage } from "@/pages/BillingPage";
import { CreateLessonPage } from "@/pages/CreateLessonPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { LandingPage } from "@/pages/LandingPage";
import { LessonsPage } from "@/pages/LessonsPage";
import { LoginPage } from "@/pages/LoginPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { CreateLessonSettingsPage } from "@/pages/CreateLessonSettingsPage";
import { CreateLessonPhrasesPage } from "@/pages/CreateLessonPhrasesPage";
import { CreateLessonFlow } from "@/layouts/DashboardLayout/create-lesson-flow";
import { LessonPage } from "@/pages/LessonPage.tsx";
import { LessonDetailsPage } from "@/pages/LessonDetailsPage";
import { GoogleCallbackPage } from "@/pages/GoogleCallbackPage";
import { ResetPasswordPage, ResetPasswordSuccessPage } from "@/pages/ResetPasswordPage";
import { VerificationFailedPage, VerificationSuccessPage, VerifyEmailPage } from "@/pages/VerifyEmailPage";
import { ForgotPasswordPage } from "@/pages/ForgotPasswordPage";

export const router = createBrowserRouter([
  {
    element: <LandingLayout />,
    children: [
      {
        path: "/",
        index: true,
        element: <LandingPage />,
      },
    ],
  },

  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
      {
        path: "/auth/google/callback",
        element: <GoogleCallbackPage />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPasswordPage />
      },
      {
        path: "/reset-password",
        element: <ResetPasswordPage />
      },
      {
        path: "/reset-password/success",
        element: <ResetPasswordSuccessPage />,
      },
      {
        path: "/verify-email",
        element: <VerifyEmailPage />
      },
      {
          path: "/verify-email/success",
          element: <VerificationSuccessPage />,
      },
      {
          path: "/verify-email/failed",
          element: <VerificationFailedPage />,
      },
    ],
  },

  {
    element: <DashboardLayout />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardPage />,
      },
      {
        path: "/lessons",
        element: <LessonsPage />,
      },
      {
        path: "/lessons/folders/:folderId",
        element: <LessonsPage />,
      },
      {
        path: "/lessons/playlists/:playlistId",
        element: <LessonsPage />,
      },
      {
        path: "/lessons/:lessonId",
        element: <LessonDetailsPage />,
      },
      {
        element: <CreateLessonFlow />,
        children: [
          {
            path: "/create-lesson",
            element: <CreateLessonPage />,
          },
          {
            path: "/create-lesson/:topicId/settings",
            element: <CreateLessonSettingsPage />,
          },
          {
            path: "/create-lesson/:topicId/phrases",
            element: <CreateLessonPhrasesPage />,
          },
          {
            path: "/create-lesson/:lessonId",
            element: <LessonPage />,
          }
        ]
      },
      {
        path: "/billing",
        element: <BillingPage />,
      },
      {
        path: "/settings",
        element: <SettingsPage />,
      },
    ],
  },

  {
    path: "*",
    element: <NotFoundPage />,
  },
]);