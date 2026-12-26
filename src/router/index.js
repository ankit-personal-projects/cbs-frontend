import {
  createRouter,
  createWebHistory
} from 'vue-router'

import { useAuthStore } from '../stores/authStore'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },

  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/auth/Login.vue'),
    meta: {
      guestOnly: true
    }
  },

  // Admin routes
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),

    meta: {
      requiresAuth: true,
      role: 'ADMIN'
    },

    children: [
      {
        path: '',
        redirect: '/admin/dashboard'
      },
      {
        path: 'dashboard',
        component: () =>
          import('../views/admin/Dashboard.vue')
      },
      {
        path: 'customers',
        component: () =>
          import('../components/ComingSoon.vue')
      },
      {
        path: 'accounts',
        component: () =>
          import('../components/ComingSoon.vue')
      },
      {
        path: 'deposit',
        component: () =>
          import('../components/ComingSoon.vue')
      },
      {
        path: 'withdrawal',
        component: () =>
          import('../components/ComingSoon.vue')
      },
      {
        path: 'transfer',
        component: () =>
          import('../components/ComingSoon.vue')
      },
      {
        path: 'transactions',
        component: () =>
          import('../components/ComingSoon.vue')
      }
    ]
  },

  // Customer routes
  {
    path: '/customer',
    component: () =>
      import('../layouts/CustomerLayout.vue'),

    meta: {
      requiresAuth: true,
      role: 'CUSTOMER'
    },

    children: [
      {
        path: '',
        redirect: '/customer/dashboard'
      },
      {
        path: 'dashboard',
        component: () =>
          import('../views/customer/Dashboard.vue')
      },
      {
        path: 'profile',
        component: () =>
          import('../components/ComingSoon.vue')
      },
      {
        path: 'accounts',
        component: () =>
          import('../components/ComingSoon.vue')
      },
      {
        path: 'transfer',
        component: () =>
          import('../components/ComingSoon.vue')
      },
      {
        path: 'transactions',
        component: () =>
          import('../components/ComingSoon.vue')
      }
    ]
  },

  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Global navigation guard
router.beforeEach(async (to) => {
  const authStore = useAuthStore()

  if (authStore.token && !authStore.user) {
    await authStore.restoreSession()
  }

  if (
    to.meta.requiresAuth &&
    !authStore.isAuthenticated
  ) {
    return '/login'
  }

  const dashboardPath = authStore.isAdmin
    ? '/admin/dashboard'
    : '/customer/dashboard'

  if (
    to.meta.guestOnly &&
    authStore.isAuthenticated
  ) {
    return dashboardPath
  }

  if (
    to.meta.role &&
    to.meta.role !== authStore.user?.role
  ) {
    return dashboardPath
  }

  return true
})

export default router