import api from './api'

export const getDashboardApi = (role, signal) =>
  api.get(role === 'ADMIN' ? '/admin/dashboard' : '/customer/dashboard', { signal })
