import React, { useState, useEffect, useRef } from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const RESEND_TIME = 120; // 2 minutes in seconds

const EmailVerificationPage = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [form, setForm] = useState({ email: '', otp: '' });
  const [timer, setTimer] = useState(RESEND_TIME);
  const timerRef = useRef();

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/auth/verify-email', form);
      enqueueSnackbar('Email verified! You can now log in.', { variant: 'success' });
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Verification failed', { variant: 'error' });
    }
  };

  const handleResendOtp = async () => {
    try {
      await axios.post('/auth/resend-otp', { email: form.email });
      enqueueSnackbar('A new OTP has been sent to your email.', { variant: 'success' });
      setTimer(RESEND_TIME);
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to resend OTP', { variant: 'error' });
    }
  };

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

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
          Email Verification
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
            label="OTP"
            name="otp"
            value={form.otp}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2, '& label': { color: '#093430ff' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#093430ff' }, '&:hover fieldset': { borderColor: '#093430ff' }, '&.Mui-focused fieldset': { borderColor: '#093430ff' } } }}
          />
          <Button type="submit" variant="contained" fullWidth sx={{ bgcolor: '#093430ff', color: '#fff', fontWeight: 600, '&:hover': { bgcolor: '#005555' } }}>
            Verify Email
          </Button>
        </form>
        <Typography sx={{ mt: 2, textAlign: 'center', color: '#093430ff' }}>
          Please enter the OTP sent to your email.<br />
          Didn’t get the OTP? You can resend it in{' '}
          <b>
            {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
          </b>
          .<br />
          <Button
            onClick={handleResendOtp}
            variant="text"
            size="small"
            disabled={timer !== 0 || !form.email}
            sx={{ mt: 1, color: '#093430ff', textTransform: 'none', fontWeight: 600 }}
          >
            Resend OTP
          </Button>
          <br />
          If you still don’t receive the OTP, check your spam folder or try again.
        </Typography>
      </Box>
    </Box>
  );
};

export default EmailVerificationPage;