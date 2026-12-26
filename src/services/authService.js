import api from './api'

export const loginApi = (credentials) => {
  return api.post('/auth/login', credentials)
}

export const getMeApi = () => {
  return api.get('/auth/me')
}

export const changePasswordApi = (data) => {
  return api.put('/auth/change-password', data)
}