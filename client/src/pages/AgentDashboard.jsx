import React from 'react';
import Sidebar from '../components/Sidebar';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  Button,
  CircularProgress,
  Skeleton,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Avatar,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from '../api/axios';
import DashboardTopbar from '../components/DashboardTopbar';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AgentDashboard = () => {
  const [data, setData] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  const fetchDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/agent/dashboard');
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load properties.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
    // eslint-disable-next-line
  }, []);

  const handleDelete = async () => {
    try {
      await axios.delete(`/properties/${deleteId}`);
      enqueueSnackbar('Property deleted successfully!', { variant: 'success' });
      setDeleteId(null);
      fetchDashboard();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to delete property', { variant: 'error' });
    }
  };

  return (
    <Box sx={{ display: 'flex', position: 'relative' }}>
  {/* Dashboard topbar with avatar/logout */}
  <DashboardTopbar profile={data?.profile} />
      <Sidebar heading="Agent Dashboard" />
      <Box sx={{ flex: 1, p: 3, bgcolor: '#f5f6fa', display: 'flex', justifyContent: 'center' }}>
  <Box sx={{ width: '100%', maxWidth: 700 }}>
          <Button
            variant="contained"
            sx={{ mb: 3, background: '#14544eff', color: '#fff', '&:hover': { background: '#06251f' } }}
            onClick={() => navigate('/agent/add-property')}
          >
            Add Property
          </Button>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              My Properties
            </Typography>
            {isLoading ? (
              <>
                <Skeleton variant="rectangular" height={60} sx={{ mb: 2, borderRadius: 2 }} />
                <Skeleton variant="rectangular" height={60} sx={{ mb: 2, borderRadius: 2 }} />
              </>
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              <List>
                {data && data.properties && data.properties.length === 0 && (
                  <ListItem>
                    <ListItemText primary="No properties yet." />
                  </ListItem>
                )}
                {data &&
                  data.properties &&
                  data.properties.map((property) => (
                    <ListItem
                      key={property._id}
                      divider
                      secondaryAction={
                        <>
                          <IconButton
                            edge="end"
                            aria-label="edit"
                            color="primary"
                            onClick={() => navigate(`/agent/edit-property/${property._id}`)}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            edge="end"
                            aria-label="delete"
                            color="error"
                            onClick={() => setDeleteId(property._id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </>
                      }
                    >
                      {/* Show property image thumbnail */}
                      {property.images && property.images.length > 0 && (
                        <Avatar
                          variant="rounded"
                          src={`http://localhost:3005/${property.images[0]}`}
                          alt={property.title}
                          sx={{ width: 56, height: 56, mr: 2 }}
                        />
                      )}
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            {property.title}
                            <Chip
                              label={property.approvalStatus === 'approved' ? 'Approved' : property.approvalStatus === 'pending' ? 'Pending' : 'Rejected'}
                              color={
                                property.approvalStatus === 'approved'
                                  ? 'success'
                                  : property.approvalStatus === 'pending'
                                  ? 'warning'
                                  : 'error'
                              }
                              size="small"
                            />
                          </Box>
                        }
                        secondary={`Location: ${property.location} | Price: ₹${property.price} | Status: ${property.status}`}
                      />
                    </ListItem>
                  ))}
              </List>
            )}
          </Paper>
          {/* Delete confirmation dialog */}
          <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
            <DialogTitle>Delete Property</DialogTitle>
            <DialogContent>
              Are you sure you want to delete this property? This action cannot be undone.
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setDeleteId(null)}>Cancel</Button>
              <Button onClick={handleDelete} color="error" variant="contained">
                Delete
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      </Box>
    </Box>
  );
};

export default AgentDashboard;