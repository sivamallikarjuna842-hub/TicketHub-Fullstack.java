import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboard, fetchAllBookings } from '../store/adminSlice';
import Loading from '../components/Loading';
import {
  Box, Grid, Card, CardContent, Typography, Chip, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Button,
} from '@mui/material';
import { TrendingUp, People, ConfirmationNumber, AttachMoney, Receipt } from '@mui/icons-material';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { dashboard, bookings, loading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchDashboard());
    dispatch(fetchAllBookings());
  }, [dispatch]);

  if (loading && !dashboard) return <Loading message="Loading dashboard..." />;

  const stats = [
    { label: 'Total Revenue', value: `₹${dashboard?.totalRevenue?.toLocaleString() || 0}`, icon: <AttachMoney />, color: '#4caf50' },
    { label: 'Today\'s Revenue', value: `₹${dashboard?.dailyRevenue?.toLocaleString() || 0}`, icon: <TrendingUp />, color: '#2196f3' },
    { label: 'Total Bookings', value: dashboard?.totalBookings || 0, icon: <ConfirmationNumber />, color: '#ff9800' },
    { label: 'Total Users', value: dashboard?.totalUsers || 0, icon: <People />, color: '#9c27b0' },
  ];

  const STATUS_COLORS = { PENDING: 'warning', CONFIRMED: 'success', CANCELLED: 'error', REFUNDED: 'info' };

  return (
    <Box p={3}>
      <Typography variant="h5" fontWeight={700} mb={3}>🛡️ Admin Dashboard</Typography>

      <Grid container spacing={2} mb={4}>
        {stats.map((s) => (
          <Grid item xs={6} md={3} key={s.label}>
            <Card sx={{ bgcolor: s.color, color: 'white' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Box sx={{ fontSize: 32, mb: 1 }}>{s.icon}</Box>
                <Typography variant="h5" fontWeight={700}>{s.value}</Typography>
                <Typography variant="caption">{s.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} mb={2}>Revenue Trend</Typography>
              {dashboard?.monthlyTrend?.map((m) => (
                <Box key={m.month} display="flex" justifyContent="space-between" alignItems="center" py={0.5}>
                  <Typography variant="body2">{m.month}</Typography>
                  <Box display="flex" gap={2}>
                    <Typography variant="body2" fontWeight={600}>₹{m.revenue?.toLocaleString()}</Typography>
                    <Typography variant="caption" color="text.secondary">({m.bookings} bookings)</Typography>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} mb={2}>Popular Routes</Typography>
              {dashboard?.popularRoutes?.slice(0, 5).map((r) => (
                <Box key={r.label} display="flex" justifyContent="space-between" py={0.5}>
                  <Typography variant="body2">{r.label}</Typography>
                  <Box display="flex" gap={2}>
                    <Chip label={`${r.bookingCount} bookings`} size="small" />
                    <Typography variant="body2" fontWeight={600}>₹{r.revenue?.toLocaleString()}</Typography>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} mb={2}>All Bookings</Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Booking ID</TableCell>
                      <TableCell>User</TableCell>
                      <TableCell>Seats</TableCell>
                      <TableCell align="right">Amount</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {bookings?.map((b) => (
                      <TableRow key={b.id}>
                        <TableCell><Typography variant="caption">{b.id}</Typography></TableCell>
                        <TableCell>{b.userId?.substring(0, 8)}...</TableCell>
                        <TableCell>{b.seatNumbers?.join(', ')}</TableCell>
                        <TableCell align="right">₹{b.totalAmount?.toFixed(2)}</TableCell>
                        <TableCell>
                          <Chip label={b.status} size="small" color={STATUS_COLORS[b.status] || 'default'} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}