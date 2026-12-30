const TOKEN_KEY = 'token'

export const getToken = () => sessionStorage.getItem(TOKEN_KEY) || ''

export function saveToken(token) {
  sessionStorage.setItem(TOKEN_KEY, token)
  // The React app fetches the current role from the API, instead of trusting a stored user.
  sessionStorage.removeItem('user')
}

export function clearSession() {
  sessionStorage.removeItem(TOKEN_KEY)
  sessionStorage.removeItem('user')
}
