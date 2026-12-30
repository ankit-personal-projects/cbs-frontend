import { lazy, Suspense } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Box, CircularProgress } from '@mui/material'
import { dashboardPath, selectAuth } from '../features/auth/authSlice'
import { adminNavigation, customerNavigation } from '../layouts/navigation'

const PortalLayout = lazy(() => import('../layouts/PortalLayout'))
const Login = lazy(() => import('../pages/auth/Login'))
const AdminDashboard = lazy(() => import('../pages/admin/Dashboard'))
const CustomerDashboard = lazy(() => import('../pages/customer/Dashboard'))
const Profile = lazy(() => import('../pages/customer/Profile'))
const ComingSoon = lazy(() => import('../pages/common/ComingSoon'))
const ChangePassword = lazy(() => import('../pages/common/ChangePassword'))

export function RequireAuth({ role }) {
  const { user, status } = useSelector(selectAuth)
  if (status !== 'authenticated' || !user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={dashboardPath(user.role)} replace />
  return <Outlet />
}

function GuestOnly() {
  const { user, status } = useSelector(selectAuth)
  return status === 'authenticated' && user ? <Navigate to={dashboardPath(user.role)} replace /> : <Outlet />
}

function HomeRedirect() {
  const { user, status } = useSelector(selectAuth)
  return <Navigate to={status === 'authenticated' && user ? dashboardPath(user.role) : '/login'} replace />
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<Box minHeight="100dvh" display="grid" sx={{ placeItems: 'center' }}><CircularProgress aria-label="Loading page" /></Box>}>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route element={<GuestOnly />}><Route path="/login" element={<Login />} /></Route>
        <Route element={<RequireAuth role="ADMIN" />}>
          <Route path="/admin" element={<PortalLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="change-password" element={<ChangePassword />} />
            {adminNavigation.filter((item) => !['dashboard', 'change-password'].includes(item.path)).map((item) => (
              <Route key={item.path} path={item.path} element={<ComingSoon title={item.title} />} />
            ))}
          </Route>
        </Route>
        <Route element={<RequireAuth role="CUSTOMER" />}>
          <Route path="/customer" element={<PortalLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<CustomerDashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="change-password" element={<ChangePassword />} />
            {customerNavigation.filter((item) => !['dashboard', 'profile', 'change-password'].includes(item.path)).map((item) => (
              <Route key={item.path} path={item.path} element={<ComingSoon title={item.title} />} />
            ))}
          </Route>
        </Route>
        <Route path="*" element={<HomeRedirect />} />
      </Routes>
    </Suspense>
  )
}
