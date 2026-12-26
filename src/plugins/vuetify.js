import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#1565C0',
          secondary: '#455A64',
          background: '#F5F7FA',
          success: '#2E7D32',
          error: '#D32F2F'
        }
      }
    }
  }
})