import React, { useState } from 'react';
import { Box, Typography, TextField, Button, IconButton, InputAdornment } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from '../api/axios';
import { useSnackbar } from 'notistack';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { enqueueSnackbar } = useSnackbar();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/login', form);
      login(res.data.user, res.data.token);
      enqueueSnackbar('Login successful!', { variant: 'success' });
      // Redirect logic with support for ?redirect=...
      const params = new URLSearchParams(location.search);
      const redirect = params.get('redirect');
      if (redirect) {
        navigate(redirect);
      } else if (res.data.user.role === 'admin') navigate('/admin/dashboard');
      else if (res.data.user.role === 'agent') navigate('/agent/dashboard');
      else navigate('/buyer/dashboard');
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Login failed', { variant: 'error' });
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
        marginTop: '100px',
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
        <Typography variant="h5" gutterBottom align="center" sx={{ color: '#093430ff', fontWeight: 700 }}>
          Login
        </Typography>
        <form onSubmit={handleSubmit}>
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
          <Button type="submit" variant="contained" fullWidth sx={{ bgcolor: '#093430ff', color: '#fff', fontWeight: 600, '&:hover': { bgcolor: '#005555' } }}>
            Login
          </Button>
        </form>
        <Typography variant="body2" sx={{ mt: 2, textAlign: 'center', color: '#093430ff' }}>
          New user?{' '}
          <Button component={RouterLink} to="/register" size="small" sx={{ color: '#093430ff', textTransform: 'none', fontWeight: 600 }}>
            Register here
          </Button>
        </Typography>
      </Box>
    </Box>
  );
};

export default LoginPage;