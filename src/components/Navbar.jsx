import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import {
  AppBar, Toolbar, Typography, Button, IconButton, Box, Badge,
  Avatar, Menu, MenuItem, ListItemIcon, Switch, Drawer, List, ListItem,
  ListItemButton, ListItemText, Divider,
} from '@mui/material';
import {
  Menu as MenuIcon, Dashboard, Search, ConfirmationNumber, Person, History,
  AdminPanelSettings, Notifications, Logout, DarkMode, Brightness4,
} from '@mui/icons-material';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
  { label: 'Search Tickets', icon: <Search />, path: '/search' },
  { label: 'My Bookings', icon: <ConfirmationNumber />, path: '/bookings' },
  { label: 'My Profile', icon: <Person />, path: '/profile' },
  { label: 'Booking History', icon: <History />, path: '/history' },
];

const ADMIN_ITEMS = [
  { label: 'Admin Dashboard', icon: <AdminPanelSettings />, path: '/admin', adminOnly: true },
];

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const { user } = useSelector((state) => state.auth);
  const { unreadCount } = useSelector((state) => state.notifications);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <AppBar position="sticky" elevation={1} sx={{ bgcolor: 'background.paper', color: 'text.primary' }}>
        <Toolbar>
          <IconButton edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 1, display: { md: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" fontWeight={700} sx={{ cursor: 'pointer', mr: 2 }} onClick={() => navigate('/dashboard')}>
            🎫 TicketHub
          </Typography>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, flexGrow: 1 }}>
            {NAV_ITEMS.map((item) => (
              <Button key={item.path} size="small" onClick={() => navigate(item.path)}
                sx={{ color: isActive(item.path) ? 'primary.main' : 'text.secondary', fontWeight: isActive(item.path) ? 600 : 400 }}>
                {item.label}
              </Button>
            ))}
            {user?.role === 'ADMIN' && ADMIN_ITEMS.map((item) => (
              <Button key={item.path} size="small" onClick={() => navigate(item.path)}
                sx={{ color: isActive(item.path) ? 'primary.main' : 'text.secondary', fontWeight: isActive(item.path) ? 600 : 400 }}>
                {item.label}
              </Button>
            ))}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton size="small" onClick={toggleDarkMode}>
              {darkMode ? <Brightness4 /> : <DarkMode />}
            </IconButton>
            <IconButton size="small" onClick={() => navigate('/notifications')}>
              <Badge badgeContent={unreadCount} color="error">
                <Notifications />
              </Badge>
            </IconButton>
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: 14 }}>
                {user?.name?.charAt(0)?.toUpperCase()}
              </Avatar>
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
              <MenuItem disabled><Typography variant="body2">{user?.email}</Typography></MenuItem>
              <Divider />
              <MenuItem onClick={() => { setAnchorEl(null); navigate('/profile'); }}>
                <ListItemIcon><Person fontSize="small" /></ListItemIcon> Profile
              </MenuItem>
              <MenuItem onClick={() => { setAnchorEl(null); navigate('/bookings'); }}>
                <ListItemIcon><ConfirmationNumber fontSize="small" /></ListItemIcon> My Bookings
              </MenuItem>
              {user?.role === 'ADMIN' && (
                <MenuItem onClick={() => { setAnchorEl(null); navigate('/admin'); }}>
                  <ListItemIcon><AdminPanelSettings fontSize="small" /></ListItemIcon> Admin
                </MenuItem>
              )}
              <Divider />
              <MenuItem onClick={handleLogout}>
                <ListItemIcon><Logout fontSize="small" /></ListItemIcon> Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Box sx={{ width: 260, p: 2 }}>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>🎫 TicketHub</Typography>
          <Divider sx={{ mb: 1 }} />
          <List>
            {[...NAV_ITEMS, ...(user?.role === 'ADMIN' ? ADMIN_ITEMS : [])].map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton onClick={() => { navigate(item.path); setMobileOpen(false); }}
                  selected={isActive(item.path)}>
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider sx={{ my: 1 }} />
          <List>
            <ListItem disablePadding>
              <ListItemButton onClick={toggleDarkMode}>
                <ListItemIcon>{darkMode ? <Brightness4 /> : <DarkMode />}</ListItemIcon>
                <ListItemText primary={darkMode ? 'Light Mode' : 'Dark Mode'} />
                <Switch checked={darkMode} />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={handleLogout}>
                <ListItemIcon><Logout /></ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
}