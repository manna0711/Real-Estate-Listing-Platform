import React, { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Grid,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useQuery } from '@tanstack/react-query';
import { useSnackbar } from 'notistack';
import { useAuth } from '../context/AuthContext';

const fetchProperty = async (id) => {
  const { data } = await axios.get(`/properties/${id}`);
  return data;
};

const PropertyDetailPage = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useQuery({
    queryKey: ['property', id],
    queryFn: () => fetchProperty(id),
  });
  const { enqueueSnackbar } = useSnackbar();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  // Open contact modal after login if intent was set
  React.useEffect(() => {
    const contactIntent = localStorage.getItem('contactIntent');
    if (contactIntent === id && user) {
      setOpen(true);
      localStorage.removeItem('contactIntent');
    }
  }, [id, user]);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  if (isLoading) {
    return (
      <Container maxWidth="md" sx={{ mt: 8 }}>
        <Paper sx={{ p: 4, textAlign: 'center' }}>Loading property details...</Paper>
      </Container>
    );
  }

  if (error || !data) {
    return (
      <Container maxWidth="md" sx={{ mt: 8 }}>
        <Paper sx={{ p: 4, textAlign: 'center', color: 'red' }}>
          Failed to load property details.
        </Paper>
      </Container>
    );
  }

  const property = data.property || data; // handle both {property: {...}} and {...}

  // Restrict to only approved properties
  if (property.approvalStatus !== 'approved') {
    return (
      <Container maxWidth="md" sx={{ mt: 8 }}>
        <Paper sx={{ p: 4, textAlign: 'center', color: 'orange' }}>
          This property is not approved for public viewing.
        </Paper>
      </Container>
    );
  }

  // Contact Agent Handler
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('/contact', {
        property: property._id,
        agent: property.listedBy?._id || property.listedBy,
        name: form.name,
        email: form.email,
        message: form.message,
      });
      enqueueSnackbar('Contact request sent to agent!', { variant: 'success' });
      setOpen(false);
      setForm({ ...form, message: '' });
    } catch (err) {
      enqueueSnackbar(
        err.response?.data?.message || 'Failed to send contact request',
        { variant: 'error' }
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Contact Agent button click
  const handleContactClick = () => {
    if (!user) {
      localStorage.setItem('contactIntent', id);
      navigate('/login');
    } else {
      setOpen(true);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 8 }}>
      <Card>
        {property.images && property.images.length > 0 && (
          <CardMedia
            component="img"
            height="320"
            image={`http://localhost:3005/${property.images[0]}`}
            alt={property.title}
          />
        )}
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {property.title}
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {property.location}
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {property.description}
          </Typography>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item>
              <Chip label={`Price: ₹${property.price}`} color="primary" />
            </Grid>
            <Grid item>
              <Chip label={`Type: ${property.type}`} />
            </Grid>
            <Grid item>
              <Chip label={`BHK: ${property.bhk}`} />
            </Grid>
            <Grid item>
              <Chip label={`Status: ${property.status}`} color="info" />
            </Grid>
          </Grid>
          {property.images && property.images.length > 1 && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1">Gallery:</Typography>
              <Grid container spacing={2}>
                {property.images.slice(1).map((img, idx) => (
                  <Grid item xs={4} key={idx}>
                    <img
                      src={`http://localhost:3005/${img}`}
                      alt={`Property ${idx + 2}`}
                      style={{ width: '100%', borderRadius: 8 }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
          <Box sx={{ mt: 4 }}>
            <Button
              variant="contained"
              color="secondary"
              onClick={handleContactClick}
            >
              Contact Agent
            </Button>
            {!user && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Please log in to contact the agent.
              </Typography>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Contact Agent Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Contact Agent</DialogTitle>
        <form onSubmit={handleContactSubmit}>
          <DialogContent>
            <TextField
              label="Name"
              name="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              fullWidth
              required
              sx={{ mb: 2 }}
              disabled
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              fullWidth
              required
              sx={{ mb: 2 }}
              disabled
            />
            <TextField
              label="Message"
              name="message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              fullWidth
              required
              multiline
              rows={4}
              sx={{ mb: 2 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" disabled={submitting}>
              Send
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
};

export default PropertyDetailPage;