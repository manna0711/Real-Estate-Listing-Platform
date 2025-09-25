import React, { useState, useEffect } from 'react';
import { Box, TextField, Button, Typography, Paper, MenuItem, CircularProgress, Grid, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from '../api/axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from 'notistack';

const propertyTypes = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'house', label: 'House' },
  { value: 'villa', label: 'Villa' },
  { value: 'plot', label: 'Plot' },
];

const EditPropertyPage = () => {
  const { id } = useParams();
  const [form, setForm] = useState({
    title: '',
    location: '',
    price: '',
    type: 'apartment',
    description: '',
  });
  const [currentImages, setCurrentImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const { data } = await axios.get(`/properties/${id}`);
        setForm({
          title: data.title || '',
          location: data.location || '',
          price: data.price || '',
          type: data.type || 'apartment',
          description: data.description || '',
        });
        setCurrentImages(data.images || []);
      } catch (err) {
        enqueueSnackbar('Failed to load property details', { variant: 'error' });
        navigate('/agent/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
    // eslint-disable-next-line
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setNewImages(Array.from(e.target.files));
  };

  const handleRemoveCurrentImage = (idx) => {
    setCurrentImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('location', form.location);
      formData.append('price', form.price);
      formData.append('type', form.type);
      formData.append('description', form.description);
      // Keep only the images the user didn't remove
      currentImages.forEach((img) => formData.append('existingImages[]', img));
      newImages.forEach((file) => formData.append('images', file));
      await axios.put(`/properties/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      enqueueSnackbar('Property updated successfully!', { variant: 'success' });
      navigate('/agent/dashboard');
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to update property', { variant: 'error' });
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 500, mx: 'auto', mt: 8 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Edit Property
        </Typography>
  <form onSubmit={handleSubmit} encType="multipart/form-data">
          {/* Show current images with remove option */}
          {currentImages.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1">Current Images:</Typography>
              <Grid container spacing={2}>
                {currentImages.map((img, idx) => (
                  <Grid item key={idx}>
                    <Box sx={{ position: 'relative', display: 'inline-block' }}>
                      <img
                        src={`http://localhost:3005/${img}`}
                        alt={`Property ${idx + 1}`}
                        style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 4, border: '1px solid #ccc' }}
                      />
                      <IconButton
                        size="small"
                        sx={{ position: 'absolute', top: 0, right: 0, bgcolor: 'white' }}
                        onClick={() => handleRemoveCurrentImage(idx)}
                        aria-label="Remove image"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
          {/* Upload new images */}
          <Button
            variant="outlined"
            component="label"
            sx={{ mb: 2 }}
          >
            Upload New Images
            <input
              type="file"
              hidden
              multiple
              accept="image/*"
              onChange={handleImageChange}
            />
          </Button>
          {newImages.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2">New Images Preview:</Typography>
              <Grid container spacing={2}>
                {newImages.map((file, idx) => (
                  <Grid item key={idx}>
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`New Upload ${idx + 1}`}
                      style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 4, border: '1px solid #ccc' }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
          <TextField
            label="Title"
            name="title"
            value={form.title}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <TextField
            label="Location"
            name="location"
            value={form.location}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <TextField
            label="Price"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <TextField
            select
            label="Type"
            name="type"
            value={form.type}
            onChange={handleChange}
            fullWidth
            sx={{ mb: 2 }}
          >
            {propertyTypes.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            fullWidth
            multiline
            rows={3}
            sx={{ mb: 2 }}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Update Property
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default EditPropertyPage;