import React from 'react';
import { useSnackbar } from 'notistack';
import DashboardTopbar from '../components/DashboardTopbar';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  Box,
  Typography,
  Button,
  Paper,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Avatar,
  Skeleton,
  IconButton,
  Grid,
  Chip,
  Card,
  CardContent,
} from '@mui/material';
import { useBuyerDashboard } from '../api/buyer';
import axios from '../api/axios';
// ...existing code...
import CancelIcon from '@mui/icons-material/Cancel';

const BuyerDashboard = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  // ...existing code...
  const { data, isLoading, error, refetch } = useBuyerDashboard();

  const handleAgentPromotion = async () => {
    try {
      await axios.post('/buyer/request-agent');
      enqueueSnackbar('Agent promotion request sent!', { variant: 'success' });
      refetch();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Request failed', { variant: 'error' });
    }
  };

  const handleCancelRequest = async (requestId) => {
    try {
      await axios.delete(`/buyer/request/${requestId}`);
      enqueueSnackbar('Request cancelled.', { variant: 'success' });
      refetch();
    } catch (err) {
      enqueueSnackbar(err.response?.data?.message || 'Failed to cancel request', { variant: 'error' });
    }
  };

  // Summary counts
  const totalRequests = data?.requests?.length || 0;
  const pendingRequests = data?.requests?.filter(r => r.status === 'pending').length || 0;
  const approvedRequests = data?.requests?.filter(r => r.status === 'approved').length || 0;
  const rejectedRequests = data?.requests?.filter(r => r.status === 'rejected').length || 0;
  const boughtCount = data?.boughtProperties?.length || 0;

  // Recent activity (last 5 requests, newest first)
  const recentActivity = data?.requests?.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5) || [];

  return (
    <Box sx={{ display: 'flex', position: 'relative' }}>
      {/* Dashboard topbar with avatar/logout */}
      <DashboardTopbar profile={data?.profile} />
      <Sidebar heading="Buyer Dashboard" />
      <Box sx={{ flex: 1, p: 3, bgcolor: '#f5f6fa' }}>
        {isLoading ? (
          <>
            <Skeleton variant="rectangular" height={120} sx={{ mb: 3, borderRadius: 2 }} />
            <Skeleton variant="rectangular" height={180} sx={{ mb: 3, borderRadius: 2 }} />
            <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 2 }} />
          </>
        ) : error ? (
          <Typography color="error">Failed to load dashboard.</Typography>
        ) : (
          data && (
            <>
              {/* Summary Cards */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={6} sm={3} md={2}>
                  <Card sx={{ bgcolor: '#e3f2fd' }}>
                    <CardContent>
                      <Typography variant="h6">Requests</Typography>
                      <Typography variant="h4">{totalRequests}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={6} sm={3} md={2}>
                  <Card sx={{ bgcolor: '#fffde7' }}>
                    <CardContent>
                      <Typography variant="subtitle1">Pending</Typography>
                      <Typography variant="h5" color="warning.main">{pendingRequests}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={6} sm={3} md={2}>
                  <Card sx={{ bgcolor: '#e8f5e9' }}>
                    <CardContent>
                      <Typography variant="subtitle1">Approved</Typography>
                      <Typography variant="h5" color="success.main">{approvedRequests}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={6} sm={3} md={2}>
                  <Card sx={{ bgcolor: '#ffebee' }}>
                    <CardContent>
                      <Typography variant="subtitle1">Rejected</Typography>
                      <Typography variant="h5" color="error.main">{rejectedRequests}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={6} sm={3} md={2}>
                  <Card sx={{ bgcolor: '#f3e5f5' }}>
                    <CardContent>
                      <Typography variant="subtitle1">Bought</Typography>
                      <Typography variant="h5" color="primary.main">{boughtCount}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              {/* Profile Card */}
              <Paper sx={{ p: 2, mb: 3, display: 'flex', alignItems: 'center' }}>
                <Avatar sx={{ width: 56, height: 56, mr: 2, bgcolor: 'primary.main', fontSize: 28 }}>
                  {data.profile.profileImage
                    ? (
                        <img
                          src={data.profile.profileImage.startsWith('http')
                            ? data.profile.profileImage
                            : `http://localhost:3005/${data.profile.profileImage}`}
                          alt={data.profile.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                        />
                      )
                    : data.profile.name.charAt(0).toUpperCase()}
                </Avatar>
                <Box>
                  <Typography variant="h6">Welcome, {data.profile.name}</Typography>
                  <Typography>Email: {data.profile.email}</Typography>
                  <Typography>Role: {data.profile.role}</Typography>
                  <Button
                    variant="contained"
                    sx={{
                      mt: 2,
                      background: '#008080',
                      color: '#fff',
                      '&:hover': { background: '#005555' }
                    }}
                    onClick={handleAgentPromotion}
                    disabled={data.profile.agentRequest}
                  >
                    {data.profile.agentRequest ? 'Agent Promotion Requested' : 'Request Agent Promotion'}
                  </Button>
                </Box>
              </Paper>

              {/* Recent Activity */}
              <Paper sx={{ p: 2, mb: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Recent Activity
                </Typography>
                <List>
                  {recentActivity.length === 0 && (
                    <ListItem>
                      <ListItemText primary="No recent activity." />
                    </ListItem>
                  )}
                  {recentActivity.map((req) => (
                    <ListItem key={req._id} divider>
                      <ListItemText
                        primary={`Requested ${req.type === 'buy' ? 'to buy' : 'to rent'}: ${req.property?.title || 'N/A'}`}
                        secondary={`Status: ${req.status.charAt(0).toUpperCase() + req.status.slice(1)}${req.createdAt ? ' | ' + new Date(req.createdAt).toLocaleString() : ''}`}
                      />
                      <Chip
                        label={req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                        color={req.status === 'approved' ? 'success' : req.status === 'pending' ? 'warning' : 'error'}
                        size="small"
                        sx={{ ml: 1 }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Paper>

              {/* My Property Requests Summary */}
              <Paper sx={{ p: 2, mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6" gutterBottom>
                    Recent Requests
                  </Typography>
                  <Button variant="outlined" size="small" href="/buyer/requests">
                    View All
                  </Button>
                </Box>
                <List>
                  {data.requests.filter(req => req.property?.status !== 'sold').length === 0 && (
                    <ListItem>
                      <ListItemText primary="No requests yet." />
                    </ListItem>
                  )}
                  {data.requests.filter(req => req.property?.status !== 'sold').slice(0, 3).map((req) => (
                    <ListItem key={req._id} divider>
                      <ListItemText
                        primary={<>
                          <b>{req.property?.title || 'N/A'}</b> <Chip label={req.type} size="small" sx={{ ml: 1 }} />
                        </>}
                        secondary={<>
                          <span>Status: </span>
                          <Chip
                            label={req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                            color={req.status === 'approved' ? 'success' : req.status === 'pending' ? 'warning' : 'error'}
                            size="small"
                            sx={{ mr: 1 }}
                          />
                          {req.agent && (
                            <span>Agent: {req.agent.name} ({req.agent.email})</span>
                          )}
                          {req.createdAt && (
                            <span style={{ marginLeft: 8, color: '#888' }}>Requested: {new Date(req.createdAt).toLocaleDateString()}</span>
                          )}
                        </>}
                      />
                    </ListItem>
                  ))}
                </List>
              </Paper>

              {/* My Bought Properties */}
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  My Bought Properties
                </Typography>
                <List>
                  {data.boughtProperties.length === 0 && (
                    <ListItem>
                      <ListItemText primary="No bought properties yet." />
                    </ListItem>
                  )}
                  {data.boughtProperties.map((property) => (
                    <ListItem key={property._id} divider>
                      <ListItemText
                        primary={property.title}
                        secondary={`Location: ${property.location} | Price: ₹${property.price}`}
                      />
                      <Button
                        variant="outlined"
                        size="small"
                        sx={{ ml: 2 }}
                        onClick={() => navigate(`/property/${property._id}`)}
                      >
                        Details
                      </Button>
                    </ListItem>
                  ))}
                </List>
              </Paper>
            </>
          )
        )}
      </Box>
    </Box>
  );
};

export default BuyerDashboard;