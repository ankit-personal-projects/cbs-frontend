import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#126c70', dark: '#0d5256', light: '#def1f0', contrastText: '#ffffff' },
    secondary: { main: '#29485c' },
    background: { default: '#f3f6f8', paper: '#ffffff' },
    text: { primary: '#142b3d', secondary: '#5b6d7b' },
    divider: '#dfe7ec',
    success: { main: '#24785d' }
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    h4: { fontWeight: 750, letterSpacing: '-0.035em' },
    h5: { fontWeight: 700, letterSpacing: '-0.025em' },
    h6: { fontWeight: 700 },
    button: { fontWeight: 650, textTransform: 'none' }
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: 8 } } },
    MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { outlined: { borderColor: '#dfe7ec' } } },
    MuiTextField: { defaultProps: { variant: 'outlined', fullWidth: true } },
    MuiCssBaseline: { styleOverrides: { body: { margin: 0, minWidth: 320 }, '#root': { minHeight: '100vh' } } }
  }
})
