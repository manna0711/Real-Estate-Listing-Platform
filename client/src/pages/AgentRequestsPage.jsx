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
  Stack,
  Chip,
} from '@mui/material';
import axios from '../api/axios';
import { markPropertyAsSold } from '../api/agent';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useSnackbar } from 'notistack';
import DashboardTopbar from '../components/DashboardTopbar';
import { useAuth } from '../context/AuthContext';

const fetchAgentRequests = async () => {
  const { data } = await axios.get('/agent/requests');
  return data;
};

const AgentRequestsPage = () => {
  const { user } = useAuth();
  const { data, isLoading, error } = useQuery({
    queryKey: ['agentRequests'],
    queryFn: fetchAgentRequests,
  });
  const { enqueueSnackbar } = useSnackbar();
  const queryClient = useQueryClient();

  const handleAction = async (requestId, action) => {
    try {
      await axios.patch(`/agent/requests/${requestId}`, { status: action });
      enqueueSnackbar(`Request ${action}ed successfully!`, { variant: 'success' });
      queryClient.invalidateQueries(['agentRequests']);
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Action failed', { variant: 'error' });
    }
  };

  const handleMarkAsSold = async (propertyId, buyerId) => {
    try {
      await markPropertyAsSold(propertyId, buyerId);
      enqueueSnackbar('Property marked as sold!', { variant: 'success' });
      queryClient.invalidateQueries(['agentRequests']);
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to mark as sold', { variant: 'error' });
    }
  };
  console.log('Agent Requests Data:', data);
  
  return (
    <>
      <DashboardTopbar profile={user} />
      <Box sx={{ display: 'flex' }}>
        <Sidebar />
        <Box sx={{ flex: 1, p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Buyer Requests for My Properties
        </Typography>
        <Paper sx={{ p: 2 }}>
          {isLoading ? (
            <>
              <Skeleton variant="rectangular" height={60} sx={{ mb: 2, borderRadius: 2 }} />
              <Skeleton variant="rectangular" height={60} sx={{ mb: 2, borderRadius: 2 }} />
            </>
          ) : error ? (
            <Typography color="error">Failed to load requests.</Typography>
          ) : (
            <List>
              {data && data.requests.length === 0 && (
                <ListItem>
                  <ListItemText primary="No requests yet." />
                </ListItem>
              )}
              {data &&
                data.requests.map((req) => (
                  <ListItem key={req._id} divider>
                    <Box sx={{ width: '100%' }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#27609aff' }}>
                        Property: {req.property?.title || 'N/A'}
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 700, color: '#135216ff', display: 'block', mt: 1 }}>
                        Requested by: {req.buyer && req.buyer.name ? req.buyer.name : (req.name || 'N/A')} ({req.buyer && req.buyer.email ? req.buyer.email : (req.email || 'N/A')})
                      </Typography>
                      {req.property?.status === 'sold' && req.property?.soldTo && (
                        <Typography variant="body1" sx={{ fontWeight: 700, color: '#d32f2f', display: 'block', mt: 1 }}>
                          Sold to: {req.property.soldTo.name || 'N/A'} ({req.property.soldTo.email || 'N/A'})
                        </Typography>
                      )}
                      <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Chip
                          label={req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                          color={req.status === 'approved' ? 'success' : req.status === 'rejected' ? 'error' : 'warning'}
                          size="small"
                          sx={{ fontWeight: 600, fontSize: 14 }}
                        />
                        {req.status === 'pending' && (
                          <Stack direction="row" spacing={1}>
                            <Button
                              variant="contained"
                              color="success"
                              size="small"
                              onClick={() => handleAction(req._id, 'approved')}
                            >
                              Approve
                            </Button>
                            <Button
                              variant="contained"
                              color="error"
                              size="small"
                              onClick={() => handleAction(req._id, 'rejected')}
                            >
                              Reject
                            </Button>
                          </Stack>
                        )}
                        {req.status === 'approved' && (
                            req.property?.status === 'sold' ? (
                              <Button
                                variant="contained"
                                color="warning"
                                size="small"
                                sx={{ ml: 1, fontWeight: 600, borderRadius: 2, boxShadow: 'none' }}
                                disabled
                              >
                                Sold
                              </Button>
                            ) : (
                              <Button
                                variant="contained"
                                color="success"
                                size="small"
                                sx={{ ml: 1, fontWeight: 600, borderRadius: 2, boxShadow: 'none' }}
                                onClick={() => {
                                  if (!req.property?._id || !req.buyer || !req.buyer._id) {
                                    console.log('DEBUG: Missing property._id or buyer._id', req);
                                    return;
                                  }
                                  handleMarkAsSold(req.property._id, req.buyer._id);
                                }}
                              >
                                Mark as Sold
                              </Button>
                            )
                        )}
                      </Box>
                    </Box>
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

export default AgentRequestsPage;