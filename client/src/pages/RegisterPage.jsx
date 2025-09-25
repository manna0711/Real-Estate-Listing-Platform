import React, { useState } from 'react';
import { Box, TextField, Button, Typography, MenuItem, IconButton, InputAdornment } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import axios from '../api/axios';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const roles = [
  { value: 'buyer', label: 'Buyer' },
  { value: 'agent', label: 'Agent' },
];

const RegisterPage = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'buyer',
  });
  const [profileImage, setProfileImage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showAgentAlert, setShowAgentAlert] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (e.target.name === 'role' && e.target.value === 'agent') {
      setShowAgentAlert(true);
    } else if (e.target.name === 'role') {
      setShowAgentAlert(false);
    }
  };

  const handleImageChange = (e) => {
    setProfileImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profileImage) {
      enqueueSnackbar('Profile image is required.', { variant: 'error' });
      return;
    }
    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('email', form.email);
      formData.append('password', form.password);
      formData.append('role', form.role);
      formData.append('profileImage', profileImage);
      await axios.post('/auth/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      enqueueSnackbar('Registration successful! Please check your email for the OTP and verify your email.', { variant: 'success' });
      setTimeout(() => navigate('/verify-email'), 2000);
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Registration failed', { variant: 'error' });
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#f5f6fa',
        py: 4,
        pt: 0,
        marginTop: '100px', // Increased margin to push form below navbar
        position: 'relative',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 400,
          p: { xs: 2, sm: 3 },
          bgcolor: 'white',
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        {showAgentAlert && (
          <Box sx={{ mb: 2, bgcolor: '#e3f2fd', borderRadius: 1, p: 2, border: '1px solid #1976d2' }}>
            <Typography variant="body2" sx={{ color: '#1976d2', fontWeight: 600 }}>
              Agent registration requires admin approval. After registering and verifying your email, your request will be reviewed by the admin. You will be notified once approved and can then access agent features.
            </Typography>
          </Box>
        )}
        <Typography variant="h5" gutterBottom align="center" sx={{ color: '#093430ff', fontWeight: 700 }}>
          Register
        </Typography>
  <form onSubmit={handleSubmit} encType="multipart/form-data">
          {/* Profile Image Upload - styled as avatar uploader */}
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3, mt: 2 }}>
            <Box sx={{ position: 'relative', mb: 1 }}>
              <img
                src={profileImage ? URL.createObjectURL(profileImage) : 'https://ui-avatars.com/api/?name=User&background=eee&color=555&size=128'}
                alt="Profile Preview"
                style={{ width: 96, height: 96, objectFit: 'cover', borderRadius: '50%', border: '2px solid #008080', background: '#f5f6fa' }}
              />
              <Button
                variant="contained"
                component="label"
                sx={{ position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)', minWidth: 0, px: 2, py: 0.5, fontSize: 12, borderRadius: 20, bgcolor: '#008080', color: '#fff', fontWeight: 600, boxShadow: 1, '&:hover': { bgcolor: '#006666' } }}
              >
                Change
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  required
                  onChange={handleImageChange}
                />
              </Button>
            </Box>
            <Typography variant="caption" sx={{ color: '#008080', fontWeight: 600, mt: 1 }}>
              Profile Image (required)
            </Typography>
          </Box>
          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2, '& label': { color: '#093430ff' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#093430ff' }, '&:hover fieldset': { borderColor: '#093430ff' }, '&.Mui-focused fieldset': { borderColor: '#093430ff' } } }}
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2, '& label': { color: '#093430ff' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#093430ff' }, '&:hover fieldset': { borderColor: '#093430ff' }, '&.Mui-focused fieldset': { borderColor: '#093430ff' } } }}
          />
          <TextField
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={form.password}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2, '& label': { color: '#093430ff' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#093430ff' }, '&:hover fieldset': { borderColor: '#093430ff' }, '&.Mui-focused fieldset': { borderColor: '#093430ff' } } }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((show) => !show)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            select
            label="Role"
            name="role"
            value={form.role}
            onChange={handleChange}
            fullWidth
            sx={{ mb: 2, '& label': { color: '#093430ff' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#093430ff' }, '&:hover fieldset': { borderColor: '#093430ff' }, '&.Mui-focused fieldset': { borderColor: '#093430ff' } } }}
          >
            {roles.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
          <Button type="submit" variant="contained" fullWidth sx={{ bgcolor: '#093430ff', color: '#fff', fontWeight: 600, '&:hover': { bgcolor: '#005555' } }}>
            Register
          </Button>
        </form>
        <Typography variant="body2" sx={{ mt: 2, textAlign: 'center', color: '#093430ff' }}>
          Already have an OTP?{' '}
          <Button component={RouterLink} to="/verify-email" size="small" sx={{ color: '#093430ff', textTransform: 'none', fontWeight: 600 }}>
            Verify Email
          </Button>
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, textAlign: 'center', color: '#093430ff' }}>
          Already have an account?{' '}
          <Button component={RouterLink} to="/login" size="small" sx={{ color: '#093430ff', textTransform: 'none', fontWeight: 600 }}>
            Login
          </Button>
        </Typography>
      </Box>
    </Box>
  );
};

export default RegisterPage;