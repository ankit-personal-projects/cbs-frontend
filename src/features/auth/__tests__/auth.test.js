import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'

const storage = new Map()
vi.stubGlobal('sessionStorage', {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: (key) => storage.delete(key)
})

const { createAppStore } = await import('../../../app/store')
const { login, logout, restoreSession, dashboardPath } = await import('../authSlice')
const { default: api, setUnauthorizedHandler } = await import('../../../services/api')
const originalAdapter = api.defaults.adapter

function mockAdapter(handler) {
  api.defaults.adapter = async (config) => ({
    config, data: await handler(config), status: 200, statusText: 'OK', headers: {}
  })
}

const user = { id: 1, name: 'Admin', email: 'admin@example.test', role: 'ADMIN' }

beforeEach(() => storage.clear())
afterEach(() => { api.defaults.adapter = originalAdapter })

describe('authentication', () => {
  it('logs in using the existing nested API response and stores the token', async () => {
    mockAdapter((config) => {
      expect(config.url).toBe('/auth/login')
      expect(JSON.parse(config.data)).toEqual({ email: 'admin@example.test', password: 'test' })
      return { data: { token: 'dev-token', user } }
    })
    const store = createAppStore()
    expect(await store.dispatch(login({ email: 'admin@example.test', password: 'test' }))).toBe(true)
    expect(store.getState().auth.status).toBe('authenticated')
    expect(store.getState().auth.user.role).toBe('ADMIN')
    expect(sessionStorage.getItem('token')).toBe('dev-token')
  })

  it('uses the correct customer dashboard path', async () => {
    mockAdapter(() => ({ data: { token: 'customer-token', user: { ...user, role: 'CUSTOMER' } } }))
    const store = createAppStore()
    await store.dispatch(login({ email: user.email, password: 'test' }))
    expect(dashboardPath(store.getState().auth.user.role)).toBe('/customer/dashboard')
  })

  it('does not authenticate malformed responses', async () => {
    mockAdapter(() => ({ data: { token: 'dev-token', user: { ...user, role: 'UNKNOWN' } } }))
    const store = createAppStore()
    expect(await store.dispatch(login({ email: user.email, password: 'test' }))).toBe(false)
    expect(store.getState().auth.status).toBe('anonymous')
    expect(sessionStorage.getItem('token')).toBeNull()
    expect(store.getState().auth.error).toContain('invalid user')
  })

  it('restores a session by asking the backend and attaches the Authorization header', async () => {
    sessionStorage.setItem('token', 'persisted-token')
    const store = createAppStore()
    expect(store.getState().auth.status).toBe('checking')
    mockAdapter((config) => {
      expect(config.url).toBe('/auth/me')
      expect(config.headers.get('Authorization')).toBe('Bearer persisted-token')
      return { data: user }
    })
    await store.dispatch(restoreSession())
    expect(store.getState().auth.status).toBe('authenticated')
    expect(store.getState().auth.user.email).toBe(user.email)
  })

  it('logs out on a protected request returning 401', async () => {
    sessionStorage.setItem('token', 'persisted-token')
    const store = createAppStore()
    mockAdapter(() => ({ data: user }))
    await store.dispatch(restoreSession())
    setUnauthorizedHandler(() => store.dispatch(logout()))
    api.defaults.adapter = async (config) => { throw { config, response: { status: 401, data: { message: 'Expired token' } } } }
    await expect(api.get('/admin/dashboard')).rejects.toBeDefined()
    expect(store.getState().auth.status).toBe('anonymous')
    expect(sessionStorage.getItem('token')).toBeNull()
  })

  it('clears the session on logout', async () => {
    sessionStorage.setItem('token', 'persisted-token')
    const store = createAppStore()
    store.dispatch(logout())
    expect(store.getState().auth.status).toBe('anonymous')
    expect(sessionStorage.getItem('token')).toBeNull()
  })
})
