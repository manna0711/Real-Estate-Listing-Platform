import React from 'react';
import { Box } from '@mui/material';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, ListItemButton } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HomeIcon from '@mui/icons-material/Home';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import AddBoxIcon from '@mui/icons-material/AddBox';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SIDEBAR_WIDTH = 160;

const Sidebar = ({ heading }) => {
  const { user } = useAuth();

  let links = [];
  if (user) {
    links = [
      { text: 'Home', icon: <HomeIcon />, to: '/' },
      ...(user.role === 'buyer'
        ? [
            { text: 'Dashboard', icon: <DashboardIcon />, to: '/buyer/dashboard' },
            { text: 'Browse Properties', icon: <HomeWorkIcon />, to: '/properties' },
            { text: 'My Requests', icon: <AssignmentIcon />, to: '/buyer/requests' },
          ]
        : user.role === 'agent'
        ? [
            { text: 'Dashboard', icon: <DashboardIcon />, to: '/agent/dashboard' },
            { text: 'My Properties', icon: <HomeWorkIcon />, to: '/agent/properties' },
            { text: 'Add Property', icon: <AddBoxIcon />, to: '/agent/add-property' },
            { text: 'Requests', icon: <AssignmentIcon />, to: '/agent/requests' },
          ]
        : []),
    ];
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box',
          top: 0,
          height: '100vh',
          background: '#093430ff',
          color: '#e3f2fd',
          borderRight: '2px solid #005555',
        },
        display: { xs: 'none', md: 'block' },
      }}
      open
    >
      <Box sx={{
        width: '100%',
        py: 3,
        px: 2,
        fontWeight: 700,
        fontSize: 22,
        letterSpacing: 1,
        textAlign: 'center',
        borderBottom: '2px solid #005555',
        mb: 2,
        color: '#e3f2fd',
      }}>
        {heading}
      </Box>
  {/* No extra divider after heading, only borderBottom remains */}
      <List>
        {links.map((link, idx) => (
          <React.Fragment key={link.text}>
            <ListItem disablePadding>
              <ListItemButton
                component={RouterLink}
                to={link.to}
                sx={{
                  color: '#e3f2fd',
                  '&:hover': {
                    bgcolor: '#005555',
                    color: '#fff',
                  },
                }}
              >
                <ListItemIcon sx={{ color: '#e3f2fd' }}>{link.icon}</ListItemIcon>
                <ListItemText primary={link.text} />
              </ListItemButton>
            </ListItem>
            {/* Divider after each section/menu item except last */}
            {idx < links.length - 1 && (
              <Box sx={{ width: '70%', mx: 'auto', my: 1 }}>
                <Box sx={{ height: 2, bgcolor: '#005555', borderRadius: 1 }} />
              </Box>
            )}
          </React.Fragment>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;