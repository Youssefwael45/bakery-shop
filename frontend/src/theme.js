import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#3949ab'
    },
    secondary: {
      main: '#00897b'
    },
    background: {
      default: '#f4f6fb',
      paper: '#ffffff'
    },
    text: {
      primary: '#1f2937',
      secondary: '#4b5563'
    }
  },
  shape: {
    borderRadius: 12
  },
  typography: {
    fontFamily: '"Segoe UI", "Roboto", "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: {
      textTransform: 'none',
      fontWeight: 600
    }
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(90deg, #283593 0%, #3949ab 50%, #1e88e5 100%)',
          backgroundSize: '200% 200%',
          animation: 'appbarGradientShift 10s ease infinite',
          boxShadow: '0 8px 20px rgba(30, 41, 59, 0.25)'
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          border: '1px solid #e5e7eb',
          transition: 'transform 220ms ease, box-shadow 220ms ease',
          animation: 'surfaceFadeIn 360ms ease'
        },
        elevation1: {
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 14px 28px rgba(30, 41, 59, 0.12)'
          }
        }
      }
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true
      },
      styleOverrides: {
        root: {
          transition: 'transform 200ms ease, box-shadow 200ms ease'
        },
        contained: {
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 8px 20px rgba(57, 73, 171, 0.28)'
          }
        },
        containedPrimary: {
          background: 'linear-gradient(90deg, #3949ab 0%, #1e88e5 100%)'
        }
      }
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: '1px solid #dbe3f2',
          backgroundColor: '#ffffff',
          animation: 'surfaceFadeIn 420ms ease'
        },
        columnHeaders: {
          background: 'linear-gradient(90deg, #eef2ff 0%, #e0f2f1 100%)',
          color: '#1e3a8a',
          fontWeight: 700
        },
        row: {
          transition: 'background-color 180ms ease',
          '&:hover': {
            backgroundColor: '#f8fafc'
          }
        }
      }
    }
  }
});

export default theme;
