import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, MenuItem, Grid } from '@mui/material';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import DashboardTopbar from '../components/DashboardTopbar';
import { useAuth } from '../context/AuthContext';

const propertyTypes = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'house', label: 'House' },
  { value: 'villa', label: 'Villa' },
  { value: 'plot', label: 'Plot' },
];

const listingTypes = [
  { value: 'sale', label: 'Sale' },
  { value: 'rent', label: 'Rent' },
];

const AddPropertyPage = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    title: '',
    location: '',
    price: '',
    type: 'apartment',
    listingType: 'sale',
    bhk: '',
    description: '',
  });
  const [images, setImages] = useState([]);
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('location', form.location);
      formData.append('price', form.price);
      formData.append('type', form.type);
      formData.append('bhk', form.bhk);
      formData.append('listingType', form.listingType);
      formData.append('description', form.description);
      images.forEach((file) => formData.append('images', file));
      await axios.post('/properties', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      enqueueSnackbar('Property added successfully! Awaiting admin approval.', { variant: 'success' });
      navigate('/agent/dashboard');
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to add property', { variant: 'error' });
    }
  };

  return (
    <>
      <DashboardTopbar profile={user} />
      <Box sx={{ maxWidth: 500, mx: 'auto', mt: 8 }}>
        <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Add New Property
        </Typography>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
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
            label="BHK"
            name="bhk"
            type="number"
            value={form.bhk}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2 }}
          />
          <TextField
            select
            label="Listing Type"
            name="listingType"
            value={form.listingType}
            onChange={handleChange}
            fullWidth
            required
            sx={{ mb: 2 }}
          >
            {listingTypes.map((option) => (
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
          <Button
            variant="contained"
            component="label"
            sx={{ mb: 2, backgroundColor: '#3b7474ff', color: '#fff', fontWeight: 600, '&:hover': { backgroundColor: '#006666' } }}
          >
            Upload Images
            <input
              type="file"
              hidden
              multiple
              accept="image/*"
              onChange={handleImageChange}
            />
          </Button>
          {images.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2">Image Preview:</Typography>
              <Grid container spacing={2}>
                {images.map((file, idx) => (
                  <Grid item key={idx}>
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Preview ${idx + 1}`}
                      style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 4, border: '1px solid #ccc' }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
          <Button type="submit" variant="contained" fullWidth sx={{ backgroundColor: '#008080', color: '#fff', fontWeight: 600, '&:hover': { backgroundColor: '#006666' } }}>
            Add Property
          </Button>
        </form>
      </Paper>
    </Box>
    </>
  );
};

export default AddPropertyPage;