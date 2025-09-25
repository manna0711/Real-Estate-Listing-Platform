import React, { useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import Sidebar from '../components/Sidebar';
import {
  Box,
  Typography,
  Button,
  Chip,
  Skeleton,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Modal,
  IconButton,
} from '@mui/material';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import { useAgentProperties } from '../api/agent';
import { useNavigate } from 'react-router-dom';
import DashboardTopbar from '../components/DashboardTopbar';
import { useAuth } from '../context/AuthContext';
const AgentPropertiesPage = () => {
  const { user } = useAuth();
  const { data, isLoading, error } = useAgentProperties();
  const navigate = useNavigate();
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const handleDelete = async (propertyId) => {
    setIsDeleting(true);
    try {
      await fetch(`http://localhost:3005/api/properties/${propertyId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setDeleteId(null);
      window.location.reload(); // Or refetch data if using react-query
    } catch (err) {
      alert('Failed to delete property');
    } finally {
      setIsDeleting(false);
    }
  };
  // For image gallery per property
  const [galleryState, setGalleryState] = useState({}); // { [propertyId]: { mainIdx, lightboxOpen } }

  const setGallery = (propertyId, newState) => {
    setGalleryState((prev) => ({
      ...prev,
      [propertyId]: { ...prev[propertyId], ...newState },
    }));
  };

  return (
    <>
      <DashboardTopbar profile={user} />
      <Box sx={{ display: 'flex' }}>
        <Sidebar />
        <Box sx={{ flex: 1, p: 3 }}>
        <Typography variant="h4" gutterBottom>
          My Properties
        </Typography>
        {isLoading ? (
          <Skeleton variant="rectangular" width={400} height={200} />
        ) : error ? (
          <Typography color="error">Failed to load properties.</Typography>
        ) : data && data.length === 0 ? (
          <Typography>No properties found.</Typography>
        ) : (
          <Grid container spacing={3}>
            {data.map((property) => {
              const gallery = galleryState[property._id] || { mainIdx: 0, lightboxOpen: false };
              return (
                <Grid item xs={12} md={6} lg={4} key={property._id}>
                  <Card>
                    {property.images && property.images.length > 0 && (
                      <Box sx={{ position: 'relative', textAlign: 'center', background: '#fafafa', pt: 2 }}>
                        <img
                          src={`http://localhost:3005/${property.images[gallery.mainIdx]}`}
                          alt={property.title}
                          style={{ width: '100%', maxHeight: 220, objectFit: 'contain', borderRadius: 8, cursor: 'pointer' }}
                          onClick={() => setGallery(property._id, { lightboxOpen: true })}
                        />
                        <IconButton
                          sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'white' }}
                          onClick={() => setGallery(property._id, { lightboxOpen: true })}
                          aria-label="Zoom"
                        >
                          <ZoomInIcon />
                        </IconButton>
                        {/* Thumbnails */}
                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 1, mb: 1 }}>
                          {property.images.map((img, idx) => (
                            <Box
                              key={idx}
                              sx={{
                                border: idx === gallery.mainIdx ? '2px solid #1976d2' : '1px solid #ccc',
                                borderRadius: 2,
                                p: 0.5,
                                cursor: 'pointer',
                                background: idx === gallery.mainIdx ? '#e3f2fd' : 'white',
                              }}
                              onClick={() => setGallery(property._id, { mainIdx: idx })}
                            >
                              <img
                                src={`http://localhost:3005/${img}`}
                                alt={`Thumbnail ${idx + 1}`}
                                style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 4 }}
                              />
                            </Box>
                          ))}
                        </Box>
                        {/* Lightbox Modal */}
                        <Modal open={gallery.lightboxOpen} onClose={() => setGallery(property._id, { lightboxOpen: false })}>
                          <Box
                            sx={{
                              position: 'fixed',
                              top: 0,
                              left: 0,
                              width: '100vw',
                              height: '100vh',
                              bgcolor: 'rgba(0,0,0,0.85)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              zIndex: 2000,
                            }}
                            onClick={() => setGallery(property._id, { lightboxOpen: false })}
                          >
                            <img
                              src={`http://localhost:3005/${property.images[gallery.mainIdx]}`}
                              alt={property.title}
                              style={{ maxWidth: '90vw', maxHeight: '90vh', borderRadius: 8, boxShadow: '0 8px 32px #0008' }}
                            />
                          </Box>
                        </Modal>
                      </Box>
                    )}
                    <CardContent>
                      <Typography variant="h6">{property.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {property.location}
                      </Typography>
                      <Typography variant="body2">Type: {property.type}</Typography>
                      <Typography variant="body2">Price: ₹{property.price}</Typography>
                      <Typography variant="body2">Status: <Chip label={property.approvalStatus} size="small" color={property.approvalStatus === 'approved' ? 'success' : property.approvalStatus === 'pending' ? 'warning' : 'error'} /></Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>{property.description}</Typography>
                      <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                        <Button
                          variant="contained"
                          color="info"
                          size="small"
                          sx={{ borderRadius: 2, minWidth: 80, fontWeight: 600 }}
                          onClick={() => navigate(`/agent/edit-property/${property._id}`)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                          sx={{ borderRadius: 2, minWidth: 80, fontWeight: 600 }}
                          startIcon={<DeleteIcon />}
                          disabled={isDeleting && deleteId === property._id}
                          onClick={() => setDeleteId(property._id)}
                        >
                          Delete
                        </Button>
                      </Box>
      {/* Delete confirmation modal */}
      <Modal open={!!deleteId} onClose={() => setDeleteId(null)}>
        <Box sx={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', bgcolor: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
          <Box sx={{ bgcolor: 'white', p: 4, borderRadius: 2, minWidth: 320 }}>
            <Typography variant="h6" gutterBottom>Delete Property</Typography>
            <Typography gutterBottom>Are you sure you want to delete this property? This action cannot be undone.</Typography>
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Button variant="outlined" onClick={() => setDeleteId(null)}>Cancel</Button>
              <Button variant="contained" color="error" onClick={() => handleDelete(deleteId)} disabled={isDeleting}>Delete</Button>
            </Box>
          </Box>
        </Box>
      </Modal>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}
        </Box>
      </Box>
    </>
  );
};
export default AgentPropertiesPage;
