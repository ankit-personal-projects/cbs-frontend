import api from './api'

export const createUserApi = (data) => {
  return api.post('/super-admin/users', data)
}

export const getUsersApi = ({
  page = 1,
  limit = 10,
  signal
} = {}) => {
  return api.get('/super-admin/users', {
    params: {
      page,
      limit
    },
    signal
  })
}