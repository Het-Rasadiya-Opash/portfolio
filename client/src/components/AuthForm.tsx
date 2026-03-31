import {
  Box,
  Button,
  Tab,
  Tabs,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
} from '@mui/material';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import { useState, type FormEvent } from 'react';

type Props = {
  mode: 'login' | 'register';
  authForm: { name: string; email: string; password: string };
  onChange: (name: string, value: string) => void;
  onSubmit: (event: FormEvent) => void;
  onToggleMode: () => void;
};

const AuthForm = ({ mode, authForm, onChange, onSubmit, onToggleMode }: Props) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(ellipse at 20% 50%, rgba(57,255,20,0.04) 0%, transparent 60%), #0A0D08',
        p: 2,
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 420,
          background: '#111814',
          border: '1px solid rgba(57,255,20,0.12)',
          borderRadius: '20px',
          p: 4,
          boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
        }}
      >
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #39FF14 0%, #2ACC0F 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 20px rgba(57,255,20,0.35)',
            }}
          >
            <AccountBalanceWalletRoundedIcon sx={{ color: '#000', fontSize: 22 }} />
          </Box>
          <Box>
            <Typography
              sx={{ fontWeight: 800, fontSize: '1.1rem', color: '#E8F5E2', letterSpacing: '0.04em' }}
            >
              PRECISION
              <Box component="span" sx={{ color: '#39FF14' }}>
                .IO
              </Box>
            </Typography>
            <Typography sx={{ fontSize: '0.65rem', color: '#3a5a30', letterSpacing: '0.1em' }}>
              FINANCIAL INTELLIGENCE
            </Typography>
          </Box>
        </Box>

        {/* Mode Tabs */}
        <Tabs
          value={mode === 'login' ? 0 : 1}
          onChange={(_, v) => (v === 0 ? mode === 'register' && onToggleMode() : mode === 'login' && onToggleMode())}
          sx={{
            mb: 3,
            borderBottom: '1px solid rgba(57,255,20,0.1)',
            '& .MuiTabs-indicator': { backgroundColor: '#39FF14', height: 2 },
            '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontSize: '0.875rem', color: '#7A9B6E' },
            '& .Mui-selected': { color: '#39FF14 !important' },
          }}
        >
          <Tab label="Sign In" />
          <Tab label="Create Account" />
        </Tabs>

        <Box component="form" onSubmit={onSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="h5" sx={{ color: '#E8F5E2', fontWeight: 700, mb: 0.5 }}>
            {mode === 'login' ? 'Welcome back' : 'Get started'}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            {mode === 'login'
              ? 'Sign in to your financial dashboard'
              : 'Create your account to begin tracking'}
          </Typography>

          {mode === 'register' && (
            <TextField
              label="Full Name"
              fullWidth
              value={authForm.name}
              onChange={(e) => onChange('name', e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                  </InputAdornment>
                ),
              }}
            />
          )}

          <TextField
            label="Email Address"
            fullWidth
            type="email"
            value={authForm.email}
            onChange={(e) => onChange('email', e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Password"
            fullWidth
            type={showPassword ? 'text' : 'password'}
            value={authForm.password}
            onChange={(e) => onChange('password', e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockRoundedIcon sx={{ color: '#7A9B6E', fontSize: 18 }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowPassword((p) => !p)} sx={{ color: '#7A9B6E' }}>
                    {showPassword ? <VisibilityOffRoundedIcon fontSize="small" /> : <VisibilityRoundedIcon fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            sx={{ mt: 1, py: 1.4 }}
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </Button>

          <Button
            type="button"
            fullWidth
            onClick={onToggleMode}
            sx={{ color: '#7A9B6E', fontSize: '0.8rem', '&:hover': { color: '#39FF14' } }}
          >
            {mode === 'login' ? "Don't have an account? Register" : 'Already have an account? Sign In'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default AuthForm;
