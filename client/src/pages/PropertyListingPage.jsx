import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  Button,
  Chip,
  Skeleton,
  Stack,
} from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from 'notistack';

const fetchProperties = async () => {
  const { data } = await axios.get('/properties?status=available&approvalStatus=approved');
  return data;
};

const PropertyListingPage = () => {
  const { user } = useAuth();
  const { data, isLoading, error } = useQuery({
    queryKey: ['availableProperties'],
    queryFn: fetchProperties,
  });
  const { enqueueSnackbar } = useSnackbar();
  const queryClient = useQueryClient();
  const [requesting, setRequesting] = useState({});
  // Track selected image index for each property
  const [selectedImageIdx, setSelectedImageIdx] = useState({});
  const [contactOpen, setContactOpen] = useState(false);
  const [contactProperty, setContactProperty] = useState(null);
  const [contactForm, setContactForm] = useState({ name: user?.name || '', email: user?.email || '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleRequest = async (propertyId, type) => {
    setRequesting((prev) => ({ ...prev, [propertyId]: true }));
    try {
      await axios.post('/buyer/request', { propertyId, type });
      enqueueSnackbar(`Request sent for ${type === 'buy' ? 'buying' : 'renting'}!`, { variant: 'success' });
      queryClient.invalidateQueries(['availableProperties']);
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to send request', { variant: 'error' });
    } finally {
      setRequesting((prev) => ({ ...prev, [propertyId]: false }));
    }
  };

  // Contact Agent Handler
  const handleContactClick = (property) => {
    if (!user) {
      localStorage.setItem('contactIntent', property._id);
      navigate('/login');
    } else {
      setContactProperty(property);
      setContactForm({ name: user?.name || '', email: user?.email || '', message: '' });
      setContactOpen(true);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('/contact', {
        property: contactProperty._id,
        agent: contactProperty.listedBy?._id || contactProperty.listedBy,
        name: contactForm.name,
        email: contactForm.email,
        message: contactForm.message,
      });
      enqueueSnackbar('Contact request sent to agent!', { variant: 'success' });
      setContactOpen(false);
      setContactForm({ ...contactForm, message: '' });
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to send contact request', { variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  // Open contact modal after login if intent was set
  React.useEffect(() => {
    const contactIntent = localStorage.getItem('contactIntent');
    if (contactIntent && data) {
      const prop = data.find((p) => p._id === contactIntent);
      if (prop && user) {
        setContactProperty(prop);
        setContactForm({ name: user?.name || '', email: user?.email || '', message: '' });
        setContactOpen(true);
        localStorage.removeItem('contactIntent');
      }
    }
  }, [user, data]);

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', mt: 6 }}>
      <Typography variant="h4" gutterBottom>
        Browse Properties
      </Typography>
      <Paper sx={{ p: 2 }}>
        {isLoading ? (
          <>
            <Skeleton variant="rectangular" height={120} sx={{ mb: 2, borderRadius: 2 }} />
            <Skeleton variant="rectangular" height={120} sx={{ mb: 2, borderRadius: 2 }} />
          </>
        ) : error ? (
          <Typography color="error">Failed to load properties.</Typography>
        ) : (
          <List>
            {data && data.length === 0 && (
              <ListItem>
                <ListItemText primary="No properties available." />
              </ListItem>
            )}
            {data &&
              data.map((property) => {
                const mainIdx = selectedImageIdx[property._id] || 0;
                return (
                  <ListItem key={property._id} divider alignItems="flex-start" sx={{ flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'flex-start', sm: 'center' } }}>
                    {/* Property Image */}
                    {property.images && property.images.length > 0 && (
                      <Box sx={{ minWidth: 140, maxWidth: 180, mr: 2, mb: { xs: 2, sm: 0 } }}>
                        <img
                          src={`http://localhost:3005/${property.images[mainIdx]}`}
                          alt={property.title}
                          style={{ width: '100%', height: 100, objectFit: 'cover', borderRadius: 8 }}
                        />
                      </Box>
                    )}
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6">{property.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {property.location}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        ₹{property.price} | {property.type} | BHK: {property.bhk}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {property.description}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', mb: 1 }}>
                        <Chip label={property.status} color="info" size="small" sx={{ mr: 1 }} />
                        {property.status === 'sold' && (
                          <Chip label="Sold" color="error" size="small" sx={{ mr: 1 }} />
                        )}
                        {property.approvalStatus === 'approved' && (
                          <Chip label="Approved" color="success" size="small" sx={{ mr: 1 }} />
                        )}
                      </Box>
                      {/* Gallery thumbnails */}
                      {property.images && property.images.length > 1 && (
                        <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                          {property.images.map((img, idx) => (
                            <img
                              key={idx}
                              src={`http://localhost:3005/${img}`}
                              alt={`Thumbnail ${idx + 1}`}
                              style={{
                                width: 40,
                                height: 40,
                                objectFit: 'cover',
                                borderRadius: 4,
                                border: mainIdx === idx ? '2px solid #1976d2' : '2px solid transparent',
                                cursor: 'pointer',
                                opacity: mainIdx === idx ? 1 : 0.7,
                              }}
                              onClick={() => setSelectedImageIdx((prev) => ({ ...prev, [property._id]: idx }))}
                            />
                          ))}
                        </Box>
                      )}
                      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        <Button
                          variant="contained"
                          color="secondary"
                          onClick={() => handleContactClick(property)}
                        >
                          Contact Agent
                        </Button>
                        {user && user.role === 'buyer' && (
                          <>
                            <Button
                              variant="contained"
                              color="primary"
                              size="small"
                              disabled={requesting[property._id] || property.status === 'sold'}
                              onClick={() => handleRequest(property._id, 'buy')}
                            >
                              Buy
                            </Button>
                            <Button
                              variant="outlined"
                              color="secondary"
                              size="small"
                              disabled={requesting[property._id] || property.status === 'sold'}
                              onClick={() => handleRequest(property._id, 'rent')}
                            >
                              Rent
                            </Button>
                          </>
                        )}
                      </Stack>
                    </Box>
                  </ListItem>
                );
              })}
          </List>
        )}
      </Paper>

      {/* Contact Agent Dialog */}
      <Dialog open={contactOpen} onClose={() => setContactOpen(false)}>
        <DialogTitle>Contact Agent</DialogTitle>
        <form onSubmit={handleContactSubmit}>
          <DialogContent>
            <TextField
              label="Name"
              name="name"
              value={contactForm.name}
              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
              fullWidth
              required
              sx={{ mb: 2 }}
              disabled
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={contactForm.email}
              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
              fullWidth
              required
              sx={{ mb: 2 }}
              disabled
            />
            <TextField
              label="Message"
              name="message"
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              fullWidth
              required
              multiline
              rows={4}
              sx={{ mb: 2 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setContactOpen(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" disabled={submitting}>
              Send
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default PropertyListingPage;