import DashboardTopbar from '../components/DashboardTopbar';
import React from 'react';
import Sidebar from '../components/Sidebar';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Chip,
  Skeleton,
} from '@mui/material';
import CancelIcon from '@mui/icons-material/Cancel';
import { useBuyerDashboard } from '../api/buyer';
import axios from '../api/axios';
import { useSnackbar } from 'notistack';

const MyRequestsPage = () => {
  // Dummy profile for topbar (replace with actual profile if available)
  const profile = { name: 'Buyer' };
  const { data, isLoading, error, refetch } = useBuyerDashboard();
  const { enqueueSnackbar } = useSnackbar();

  const handleCancelRequest = async (requestId) => {
    try {
      await axios.delete(`/buyer/request/${requestId}`);
      enqueueSnackbar('Request cancelled.', { variant: 'success' });
      refetch();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to cancel request', { variant: 'error' });
    }
  };

  return (
    <>
      <DashboardTopbar profile={profile} />
      <Box sx={{ display: 'flex' }}>
        <Sidebar />
        <Box sx={{ flex: 1, p: 3 }}>
          <Typography variant="h4" gutterBottom>
            My Property Requests
          </Typography>
          <Paper sx={{ p: 2 }}>
            {isLoading ? (
              <>
                <Skeleton variant="rectangular" height={120} sx={{ mb: 2, borderRadius: 2 }} />
                <Skeleton variant="rectangular" height={120} sx={{ borderRadius: 2 }} />
              </>
            ) : error ? (
              <Typography color="error">Failed to load requests.</Typography>
            ) : (
              <List>
                {data?.requests?.length === 0 && (
                  <ListItem>
                    <ListItemText primary="No requests yet." component="div" />
                  </ListItem>
                )}
                {data?.requests?.map((req) => (
                  <ListItem key={req._id} divider
                    secondaryAction={
                      req.status === 'pending' && (
                        <IconButton
                          edge="end"
                          aria-label="cancel"
                          color="error"
                          onClick={() => handleCancelRequest(req._id)}
                        >
                          <CancelIcon />
                        </IconButton>
                      )
                    }
                  >
                    <ListItemText
                      primary={
                        <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                          <b>{req.property?.title || 'N/A'}</b>
                          <span style={{ marginLeft: 8, verticalAlign: 'middle' }}>
                            <Chip label={req.type} size="small" />
                          </span>
                        </span>
                      }
                      secondary={
                        <span style={{ display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap' }}>
                          <span>Status: </span>
                          <span style={{ marginLeft: 8, verticalAlign: 'middle' }}>
                            <Chip
                              label={req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                              color={req.status === 'approved' ? 'success' : req.status === 'pending' ? 'warning' : 'error'}
                              size="small"
                            />
                          </span>
                          {req.agent && (
                            <span style={{ marginLeft: 8 }}>Agent: {req.agent.name} ({req.agent.email})</span>
                          )}
                          {req.createdAt && (
                            <span style={{ marginLeft: 8, color: '#888' }}>Requested: {new Date(req.createdAt).toLocaleDateString()}</span>
                          )}
                        </span>
                      }
                      primaryTypographyProps={{ component: 'span' }}
                      secondaryTypographyProps={{ component: 'span' }}
                    />
                  </ListItem>
                ))}
              </List>
            )}
          </Paper>
        </Box>
      </Box>
    </>
  );
};

export default MyRequestsPage;