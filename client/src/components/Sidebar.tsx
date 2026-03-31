import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Button,
  Divider,
} from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import AddCircleRoundedIcon from '@mui/icons-material/AddCircleRounded';
import AccountBalanceRoundedIcon from '@mui/icons-material/AccountBalanceRounded';
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';

const DRAWER_WIDTH = 224;

const NAV_ITEMS = [
  { label: 'Dashboard', icon: <DashboardRoundedIcon />, tab: 0 },
  { label: 'Portfolio', icon: <AccountBalanceWalletRoundedIcon />, tab: 1 },
  { label: 'Add Income', icon: <AddCircleRoundedIcon />, tab: 2 },
  { label: 'Add Investment', icon: <AccountBalanceRoundedIcon />, tab: 3 },
  { label: 'Transactions', icon: <SwapHorizRoundedIcon />, tab: 4 },
];

interface SidebarProps {
  activeTab: number;
  onTabChange: (tab: number) => void;
  netWorth: number;
  netWorthChange: number;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({ activeTab, onTabChange, netWorth, netWorthChange, mobileOpen, onMobileClose }: SidebarProps) {
  const drawerContent = (
    <>
      {/* Logo */}
      <Box sx={{ px: 3, pt: 3, pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #5bff49 0%, #07ca09 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AccountBalanceWalletRoundedIcon sx={{ fontSize: 18, color: '#003700' }} />
          </Box>
          <Typography
            variant="h6"
            sx={{
              color: '#f9f9fd',
              fontWeight: 800,
              letterSpacing: '0.05em',
              fontSize: '0.95rem',
            }}
          >
            PRECISION
            <Box component="span" sx={{ color: '#5bff49' }}>
              .IO
            </Box>
          </Typography>
        </Box>
      </Box>

      {/* Net Worth */}
      <Box sx={{ px: 3, py: 2 }}>
        <Typography variant="overline" sx={{ color: '#aaabaf' }}>
          NET WORTH
        </Typography>
        <Typography variant="h5" sx={{ color: '#f9f9fd', fontWeight: 700, mt: 0.25 }}>
          ₹{netWorth.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
          <Typography
            variant="caption"
            sx={{
              color: netWorthChange >= 0 ? '#5bff49' : '#ff7351',
              fontWeight: 600,
              fontSize: '0.75rem',
            }}
          >
            {netWorthChange >= 0 ? '▲' : '▼'} {Math.abs(netWorthChange).toFixed(1)}%
          </Typography>
        </Box>
      </Box>

      <Divider />

      {/* Nav Items */}
      <List sx={{ px: 0, py: 1, flex: 1 }}>
        {NAV_ITEMS.map((item) => (
          <ListItemButton
            key={item.label}
            selected={activeTab === item.tab}
            onClick={() => onTabChange(item.tab)}
            sx={{
              py: 1.25,
              mx: 1,
              borderRadius: '12px',
              mb: 0.5,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 36,
                color: activeTab === item.tab ? '#5bff49' : '#aaabaf',
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{
                fontSize: '0.875rem',
                fontWeight: activeTab === item.tab ? 600 : 400,
                color: activeTab === item.tab ? '#f9f9fd' : '#aaabaf',
              }}
            />
          </ListItemButton>
        ))}
      </List>

      {/* Add Salary / Income Button */}
      <Box sx={{ p: 2 }}>
        <Button
          variant="contained"
          fullWidth
          startIcon={<AddRoundedIcon />}
          onClick={() => onTabChange(2)}
          sx={{
            py: 1.25,
            fontSize: '0.875rem',
          }}
        >
          Add Income
        </Button>
      </Box>

      {/* Footer */}
      <Box sx={{ px: 3, pb: 2 }}>
        <Typography variant="caption" sx={{ color: '#46484b', fontSize: '0.65rem' }}>
          V2.4.0 • SYSTEM OPERATIONAL
        </Typography>
      </Box>
    </>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { lg: DRAWER_WIDTH }, flexShrink: { lg: 0 } }}
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, backgroundColor: '#171a1d', borderRight: '1px solid rgba(70, 72, 75, 0.2)' },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', lg: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, backgroundColor: '#171a1d', borderRight: '1px solid rgba(70, 72, 75, 0.2)' },
          overflowX: 'hidden'
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}
