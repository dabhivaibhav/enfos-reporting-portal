import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1b4f8a', dark: '#12365f', light: '#4478b3' },
    secondary: { main: '#0f7b6c' },
    background: { default: '#f5f7fa', paper: '#ffffff' },
    text: { primary: '#1a2433', secondary: '#5b6b80' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
    h1: { fontSize: '1.9rem', fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontSize: '1.4rem', fontWeight: 650, letterSpacing: '-0.01em' },
    h3: { fontSize: '1.1rem', fontWeight: 600 },
    body2: { color: '#5b6b80' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #e3e8ef',
          boxShadow: '0 1px 2px rgba(16, 24, 40, 0.04)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
      },
    },
  },
});
