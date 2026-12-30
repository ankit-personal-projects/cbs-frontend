import api from './api'
import { ROLE_CONFIG } from '../constants/roles'

export const getDashboardApi = (role, signal) => {
  const config = ROLE_CONFIG[role]

  if (!config) {
    return Promise.reject(
      new Error('Invalid user role')
    )
  }

  return api.get(
    `/${config.prefix}/dashboard`,
    { signal }
  )
}