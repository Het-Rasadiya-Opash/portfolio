import { createTheme } from '@mui/material/styles';

// ── PRECISION.IO Color System (Material Design 3) ──────────────────────────
// Primary:   #5bff49  (neon green)
// Tertiary:  #9df7ff  (cyan accent)
// Background: #0c0e11 (near-black)
// Surface containers: #171a1d → #1d2024 → #23262a
// On-surface: #f9f9fd  |  Variant: #aaabaf
// Outline: #46484b  |  #747579
// ──────────────────────────────────────────────────────────────────────────

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#5bff49',
      light: '#7fff70',
      dark: '#07ca09',
      contrastText: '#005e00',
    },
    secondary: {
      main: '#8ef9a5',
      dark: '#006d32',
      contrastText: '#005f2b',
    },
    background: {
      default: '#0c0e11',
      paper: '#171a1d',
    },
    text: {
      primary: '#f9f9fd',
      secondary: '#aaabaf',
      disabled: '#747579',
    },
    success: { main: '#5bff49', contrastText: '#005e00' },
    error: { main: '#ff7351', dark: '#d53d18', contrastText: '#450900' },
    divider: '#46484b',
    action: {
      hover: 'rgba(91,255,73,0.06)',
      selected: 'rgba(91,255,73,0.12)',
    },
  },
  typography: {
    fontFamily: '"Manrope", "Inter", "Roboto", sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-1px' },
    h2: { fontWeight: 800, letterSpacing: '-0.5px' },
    h3: { fontWeight: 700, letterSpacing: '-0.5px' },
    h4: { fontWeight: 700, letterSpacing: '-0.5px' },
    h5: { fontWeight: 700, letterSpacing: '-0.25px' },
    h6: { fontWeight: 700, letterSpacing: '0.01em' },
    body1: { fontFamily: '"Inter", "Roboto", sans-serif' },
    body2: {
      fontFamily: '"Inter", "Roboto", sans-serif',
      color: '#aaabaf',
    },
    caption: {
      fontFamily: '"Inter", "Roboto", sans-serif',
      color: '#747579',
    },
    overline: {
      fontFamily: '"Inter", "Roboto", sans-serif',
      letterSpacing: '0.15em',
      fontSize: '0.65rem',
      color: '#aaabaf',
    },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#0c0e11',
          color: '#f9f9fd',
        },
        '*': {
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#0c0e11',
          borderRight: '1px solid rgba(35,38,42,0.5)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(12,14,17,0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(35,38,42,0.4)',
          boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#171a1d',
          border: '1px solid rgba(70,72,75,0.3)',
          borderRadius: 16,
          backgroundImage: 'none',
          transition: 'border-color 0.2s, box-shadow 0.2s, background-color 0.2s',
          '&:hover': {
            borderColor: 'rgba(91,255,73,0.2)',
            boxShadow: '0 4px 32px rgba(91,255,73,0.05)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: '#171a1d',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 700,
          fontFamily: '"Manrope", "Inter", sans-serif',
          borderRadius: 12,
          transition: 'all 0.2s',
          '&:active': { transform: 'scale(0.97)' },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #5bff49 0%, #07ca09 100%)',
          color: '#003700',
          boxShadow: '0 4px 20px rgba(91,255,73,0.25)',
          '&:hover': {
            background: 'linear-gradient(135deg, #7fff70 0%, #5bff49 100%)',
            boxShadow: '0 6px 28px rgba(91,255,73,0.4)',
          },
        },
        outlinedPrimary: {
          borderColor: 'rgba(91,255,73,0.35)',
          color: '#5bff49',
          '&:hover': {
            borderColor: '#5bff49',
            backgroundColor: 'rgba(91,255,73,0.06)',
          },
        },
        textPrimary: {
          color: '#5bff49',
          '&:hover': { backgroundColor: 'rgba(91,255,73,0.06)' },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          margin: '2px 8px',
          transition: 'all 0.2s',
          '&.Mui-selected': {
            backgroundColor: '#171a1d',
            borderLeft: '4px solid #5bff49',
            color: '#5bff49',
            paddingLeft: '12px',
            '&:hover': { backgroundColor: '#1d2024' },
          },
          '&:hover': {
            backgroundColor: '#111417',
            transform: 'translateX(2px)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            backgroundColor: '#23262a',
            '& fieldset': { borderColor: 'transparent' },
            '&:hover fieldset': { borderColor: 'rgba(91,255,73,0.3)' },
            '&.Mui-focused fieldset': { borderColor: '#5bff49' },
          },
          '& .MuiInputLabel-root': { color: '#aaabaf' },
          '& .MuiInputLabel-root.Mui-focused': { color: '#5bff49' },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: { borderRadius: 10 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 700,
          fontFamily: '"Manrope", "Inter", sans-serif',
        },
        colorSuccess: {
          backgroundColor: '#006d32',
          color: '#e4ffe3',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: 'rgba(46,48,51,0.6)' },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12, fontFamily: '"Inter", sans-serif' },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          transition: 'all 0.2s',
          '&:hover': { backgroundColor: '#23262a' },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(46,48,51,0.4)',
        },
        head: {
          color: '#aaabaf',
          fontSize: '0.65rem',
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        },
      },
    },
  },
});

export default theme;
