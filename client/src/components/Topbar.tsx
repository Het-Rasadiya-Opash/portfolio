import { AppBar, Box, InputAdornment, TextField, IconButton, Toolbar, Typography } from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';

const DRAWER_WIDTH = 224;

interface TopbarProps {
  activeTabLabel: string;
  userName: string;
  onLogout: () => void;
  onTabChange: (tab: number) => void;
  onDrawerToggle: () => void;
}

export default function Topbar({ activeTabLabel, userName, onLogout, onTabChange, onDrawerToggle }: TopbarProps) {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: { lg: `calc(100% - ${DRAWER_WIDTH}px)` },
        ml: { lg: `${DRAWER_WIDTH}px` },
        background: 'rgba(12,14,17,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(35,38,42,0.4)',
        zIndex: (theme) => theme.zIndex.drawer - 1,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 3 }, minHeight: '64px !important' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onDrawerToggle}
            sx={{ mr: 1, display: { lg: 'none' }, color: '#5bff49' }}
          >
            <MenuRoundedIcon />
          </IconButton>
          
          {/* Nav Links - Hidden on mobile, shown on desktop */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3 }}>
            {['Dashboard', 'Portfolio', 'Add Income', 'Add Investment', 'Transactions'].map((item, index) => (
              <Typography
                key={item}
                variant="body2"
                onClick={() => onTabChange(index)}
                sx={{
                  cursor: 'pointer',
                  color: item === activeTabLabel ? '#5bff49' : '#aaabaf',
                  fontWeight: item === activeTabLabel ? 600 : 400,
                  fontSize: '0.875rem',
                  pb: item === activeTabLabel ? '2px' : 0,
                  borderBottom: item === activeTabLabel ? '2px solid #5bff49' : 'none',
                  transition: 'color 0.2s',
                  '&:hover': { color: '#f9f9fd' },
                }}
              >
                {item}
              </Typography>
            ))}
          </Box>
          
          {/* Mobile Title */}
          <Typography
            variant="h6"
            sx={{
              display: { xs: 'block', md: 'none' },
              color: '#f9f9fd',
              fontWeight: 800,
              fontSize: '1rem',
            }}
          >
            {activeTabLabel}
          </Typography>
        </Box>

        {/* Right actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1.5 } }}>
          <TextField
            size="small"
            placeholder="Search..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon sx={{ color: '#aaabaf', fontSize: 18 }} />
                </InputAdornment>
              ),
            }}
            sx={{
              width: { xs: 120, sm: 200 },
              '& .MuiOutlinedInput-root': {
                fontSize: '0.8rem',
                height: 36,
                backgroundColor: '#23262a',
              },
            }}
          />
          <IconButton size="small" sx={{ color: '#aaabaf', '&:hover': { color: '#5bff49' } }}>
            <NotificationsNoneRoundedIcon fontSize="small" />
          </IconButton>
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 0.5 }}>
            <IconButton size="small" sx={{ color: '#aaabaf', '&:hover': { color: '#5bff49' } }}>
              <AccountCircleRoundedIcon fontSize="small" />
            </IconButton>
            <Typography variant="caption" sx={{ color: '#aaabaf', fontSize: '0.75rem' }}>
              {userName}
            </Typography>
          </Box>
          <IconButton
            size="small"
            onClick={onLogout}
            title="Logout"
            sx={{ color: '#aaabaf', '&:hover': { color: '#ff7351' } }}
          >
            <LogoutRoundedIcon fontSize="small" />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
