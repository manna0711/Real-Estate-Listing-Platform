import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';

const NotFound = () => {
  return (
    <Box
      sx={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        borderRadius: 3,
        boxShadow: 3,
        p: 4,
        mt: 6,
      }}
    >
      <Typography variant="h1" color="primary" sx={{ fontWeight: 700, fontSize: { xs: 60, md: 120 } }}>
        404
      </Typography>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 500 }}>
        Oops! Page not found
      </Typography>
      <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </Typography>
      <Button component={Link} to="/" variant="contained" color="primary" size="large">
        Go to Home
      </Button>
    </Box>
  );
};

export default NotFound;
