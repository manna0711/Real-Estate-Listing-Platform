import React from 'react';
import { Box, IconButton, Avatar, Menu, MenuItem } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';

const DashboardAvatar = ({ profile }) => {
  const [imgError, setImgError] = React.useState(false);
  const hasValidImage = profile.profileImage && typeof profile.profileImage === 'string' && profile.profileImage.trim() !== '' && !profile.profileImage.toLowerCase().includes('undefined') && !profile.profileImage.toLowerCase().includes('null');
  if (!imgError && hasValidImage) {
    return (
      <img
        src={profile.profileImage.startsWith('http')
          ? profile.profileImage
          : `http://localhost:3005/${profile.profileImage}`}
        alt={profile.name}
        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
        onError={() => setImgError(true)}
      />
    );
  }
  return <>{profile.name ? profile.name.charAt(0).toUpperCase() : null}</>;
};

const DashboardTopbar = ({ profile }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const { logout } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    enqueueSnackbar('Logged out successfully!', {
      variant: 'success',
      style: { background: '#70ab44ff', color: '#fff', fontWeight: 500 }
    });
    handleMenuClose();
    navigate('/');
  };

  if (!profile || !profile.name) return null;

  return (
    <Box sx={{ position: 'fixed', top: 16, right: 32, zIndex: 1300 }}>
      <IconButton onClick={handleMenuOpen} sx={{ color: '#008080' }}>
        <Avatar sx={{ bgcolor: '#008080', width: 40, height: 40 }}>
          <DashboardAvatar profile={profile} />
        </Avatar>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem onClick={handleLogout} sx={{ color: '#008080' }}>
          <LogoutIcon sx={{ mr: 1 }} /> Logout
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default DashboardTopbar;
