export function getApiError(error, fallback = 'Something went wrong. Please try again.') {
  const serverMessage = error?.response?.data?.message
  if (typeof serverMessage === 'string' && serverMessage.trim()) return serverMessage
  if (error?.code === 'ECONNABORTED') return 'The request timed out. Please try again.'
  if (error?.code === 'ERR_NETWORK') return 'Unable to reach the banking API. Check the server URL and CORS configuration.'
  if (error?.message && !error?.response) return error.message
  return fallback
}
