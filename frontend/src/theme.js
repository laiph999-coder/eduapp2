import { createTheme } from '@mui/material/styles';

// Topic color palette from reference image
export const TOPIC_COLORS = [
  { main: '#D8E3FF', dark: '#4A6CF7', text: '#2D3A6E', name: 'blue' },
  { main: '#D5EAE3', dark: '#3BA68C', text: '#1D5C4A', name: 'green' },
  { main: '#F9DCDE', dark: '#E85B6B', text: '#8B2D3A', name: 'pink' },
  { main: '#FFF4D6', dark: '#F5A623', text: '#7A5311', name: 'yellow' },
];

const theme = createTheme({
  palette: {
    primary: {
      main: '#4A6CF7',
      light: '#D8E3FF',
      dark: '#2D3A6E',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#E85B6B',
      light: '#F9DCDE',
      dark: '#8B2D3A',
    },
    background: {
      default: '#FAFAFA',
      paper: '#FFFFFF',
    },
    success: {
      main: '#3BA68C',
      light: '#D5EAE3',
    },
    warning: {
      main: '#F5A623',
      light: '#FFF4D6',
    },
    error: {
      main: '#E85B6B',
      light: '#F9DCDE',
    },
    text: {
      primary: '#1A1A2E',
      secondary: '#6B7280',
    },
    divider: 'rgba(0,0,0,0.08)',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 500 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
          padding: '8px 20px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: 6,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(0,0,0,0.06)',
          padding: '12px 16px',
        },
        head: {
          fontWeight: 600,
          fontSize: '0.8rem',
          letterSpacing: '0.3px',
        },
      },
    },
  },
});

export default theme;
