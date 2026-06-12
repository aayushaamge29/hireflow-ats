import { createBrowserRouter } from "react-router-dom";

import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";

import DashboardPage from "@/pages/dashboard/DashboardPage";
import JobsPage from "@/pages/jobs/JobsPage";
import ApplicationsPage from "@/pages/applications/ApplicationsPage";

import BrowseJobsPage from "@/pages/candidate/BrowseJobsPage";
import MyApplicationsPage from "@/pages/candidate/MyApplicationsPage";

import ProtectedRoute from "./ProtectedRoute";

import AppLayout from "@/components/layout/AppLayout";

export const router =
  createBrowserRouter([
    {
      path: "/login",
      element: <LoginPage />,
    },

    {
      path: "/register",
      element: <RegisterPage />,
    },

    {
      path: "/",
      element: (
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      ),

      children: [
        {
          path: "dashboard",
          element: <DashboardPage />,
        },

        {
          path: "jobs",
          element: <JobsPage />,
        },

        {
          path: "applications",
          element:
            <ApplicationsPage />,
        },

        {
          path: "browse-jobs",
          element:
            <BrowseJobsPage />,
        },

        {
          path: "my-applications",
          element:
            <MyApplicationsPage />,
        },
      ],
    },
  ]);