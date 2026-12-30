import axios from 'axios'
import { getToken } from '../utils/session'

const configuredUrl = import.meta.env.VITE_API_BASE_URL?.trim()
const baseURL = (configuredUrl || (import.meta.env.DEV ? 'http://localhost:5000/api' : '')).replace(/\/+$/, '')

const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
})

let onUnauthorized = () => {}
export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler
}

api.interceptors.request.use((config) => {
  if (!baseURL) {
    throw new Error('VITE_API_BASE_URL is missing. Set the backend API URL and rebuild the frontend.')
  }
  const token = getToken()
  if (token && config.url !== '/auth/login') {
    config.headers.set('Authorization', `Bearer ${token}`)
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const config = error.config
    const token = getToken()
    const header = config?.headers?.get?.('Authorization')
    // A failed sign-in or a stale request from a previous session must not clear a new session.
    if (error.response?.status === 401 && token && header === `Bearer ${token}`) {
      onUnauthorized()
    }
    return Promise.reject(error)
  }
)

export default api
