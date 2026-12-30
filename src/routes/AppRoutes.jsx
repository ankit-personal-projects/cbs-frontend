import { lazy, Suspense } from "react";

import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import { useSelector } from "react-redux";
import { Box, CircularProgress } from "@mui/material";

import { dashboardPath, selectAuth } from "../features/auth/authSlice";

import { ROLE_CONFIG, ROLES } from "../constants/roles";

import { navigationByRole } from "../layouts/navigation";

const PortalLayout = lazy(() => import("../layouts/PortalLayout"));

const Login = lazy(() => import("../pages/auth/Login"));

const RoleDashboard = lazy(() => import("../pages/common/RoleDashboard"));

const AdminDashboard = lazy(() => import("../pages/admin/Dashboard"));

const CustomerDashboard = lazy(() => import("../pages/customer/Dashboard"));

const UserManagement = lazy(
  () => import("../pages/super-admin/UserManagement"),
);

const Profile = lazy(() => import("../pages/customer/Profile"));

const ComingSoon = lazy(() => import("../pages/common/ComingSoon"));

const ChangePassword = lazy(() => import("../pages/common/ChangePassword"));

// Protected route
export function RequireAuth({ role }) {
  const { user, status } = useSelector(selectAuth);

  if (status !== "authenticated" || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    return <Navigate to={dashboardPath(user.role)} replace />;
  }

  return <Outlet />;
}

// Login route protection
function GuestOnly() {
  const { user, status } = useSelector(selectAuth);

  if (status === "authenticated" && user) {
    return <Navigate to={dashboardPath(user.role)} replace />;
  }

  return <Outlet />;
}

function HomeRedirect() {
  const { user, status } = useSelector(selectAuth);

  return (
    <Navigate
      to={
        status === "authenticated" && user ? dashboardPath(user.role) : "/login"
      }
      replace
    />
  );
}

// Map dashboards to roles
const dashboardComponents = {
  SUPER_ADMIN: RoleDashboard,
  ADMIN: AdminDashboard,
  USER: CustomerDashboard,
  ADVISOR: RoleDashboard,
};

// Map pages to navigation paths
const getPageComponent = (role, item) => {
  if (item.path === "dashboard") {
    const Dashboard = dashboardComponents[role];

    return <Dashboard />;
  }

  if (item.path === "change-password") {
    return <ChangePassword />;
  }

  if (role === ROLES.SUPER_ADMIN && item.path === "users") {
    return <UserManagement />;
  }

  if ([ROLES.USER, ROLES.ADVISOR].includes(role) && item.path === "profile") {
    return <Profile />;
  }

  return <ComingSoon title={item.title} />;
};

export default function AppRoutes() {
  return (
    <Suspense
      fallback={
        <Box minHeight="100dvh" display="grid" sx={{ placeItems: "center" }}>
          <CircularProgress />
        </Box>
      }
    >
      <Routes>
        <Route path="/" element={<HomeRedirect />} />

        <Route element={<GuestOnly />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {Object.entries(ROLE_CONFIG).map(([role, config]) => (
          <Route key={role} element={<RequireAuth role={role} />}>
            <Route path={`/${config.prefix}`} element={<PortalLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />

              {navigationByRole[role].map((item) => (
                <Route
                  key={item.path}
                  path={item.path}
                  element={getPageComponent(role, item)}
                />
              ))}
            </Route>
          </Route>
        ))}

        {/* Redirect old customer URLs */}
        <Route
          path="/customer/*"
          element={<Navigate to="/user/dashboard" replace />}
        />

        <Route path="*" element={<HomeRedirect />} />
      </Routes>
    </Suspense>
  );
}
