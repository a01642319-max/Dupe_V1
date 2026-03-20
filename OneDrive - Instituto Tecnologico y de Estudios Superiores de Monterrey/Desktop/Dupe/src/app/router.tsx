import { createBrowserRouter, Navigate } from "react-router-dom"
import RootLayout from "@/components/layout/RootLayout"
import AuthLayout from "@/components/layout/AuthLayout"
import ProtectedRoute from "@/components/layout/ProtectedRoute"
import LoginPage from "@/features/auth/pages/LoginPage"
import RegisterPage from "@/features/auth/pages/RegisterPage"

import DashboardPage from "@/features/dashboard/pages/DashboardPage"
import ContactsPage from "@/features/contacts/pages/ContactsPage"
import UsersPage from "@/features/users/pages/UsersPage"
import PropertiesPage from "@/features/properties/pages/PropertiesPage"
import PropertyFormPage from "@/features/properties/pages/PropertyFormPage"
import PropertyDetailPage from "@/features/properties/pages/PropertyDetailPage"
import LeadsPage from "@/features/leads/pages/LeadsPage"
import WebsiteConfigPage from "@/features/website/pages/WebsiteConfigPage"
import MarketPage from "@/features/market/pages/MarketPage"
import IntegrationsPage from "@/features/integrations/pages/IntegrationsPage"
import BillingPage from "@/features/billing/pages/BillingPage"
import PlansPage from "@/features/billing/pages/PlansPage"

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
    ]
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "contacts",
        element: <ContactsPage />,
      },
      {
        path: "users",
        element: <UsersPage />,
      },
      {
        path: "properties",
        children: [
          { index: true, element: <PropertiesPage /> },
          { path: "new", element: <PropertyFormPage /> },
          { path: ":id", element: <PropertyDetailPage /> },
        ]
      },
      {
        path: "leads",
        element: <LeadsPage />,
      },
      {
        path: "web",
        element: <WebsiteConfigPage />,
      },
      {
        path: "market",
        element: <MarketPage />,
      },
      {
        path: "integrations",
        element: <IntegrationsPage />,
      },
      {
        path: "billing",
        element: <BillingPage />,
      },
      {
        path: "plans",
        element: <PlansPage />,
      },
      // Other routes will be added here
    ]
  },
  {
    path: "*",
    element: <Navigate to="/" replace />
  }
])

