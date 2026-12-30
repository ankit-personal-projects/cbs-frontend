import { configureStore } from '@reduxjs/toolkit'
import authReducer, { logout } from '../features/auth/authSlice'
import { setUnauthorizedHandler } from '../services/api'

export const createAppStore = () => configureStore({
  reducer: { auth: authReducer },
  // Avoid retaining authentication tokens in Redux DevTools history.
  devTools: false
})

export const store = createAppStore()
setUnauthorizedHandler(() => store.dispatch(logout()))
