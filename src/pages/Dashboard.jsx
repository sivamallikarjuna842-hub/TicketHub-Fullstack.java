import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTickets } from '../store/ticketSlice';
import { fetchMyBookings } from '../store/bookingSlice';
import { fetchNotifications, fetchUnreadCount } from '../store/notificationSlice';
import Loading from '../components/Loading';
import {
  Box, Grid, Card, CardContent, CardMedia, Typography, Chip, Button, IconButton, Rating,
} from '@mui/material';
import { Search, ConfirmationNumber, Notifications, TrendingUp } from '@mui/icons-material';
import { format } from 'date-fns';

const CATEGORY_COLORS = {
  MOVIE: '#e91e63', BUS: '#4caf50', TRAIN: '#ff9800', FLIGHT: '#2196f3',
  EVENT: '#9c27b0', CONCERT: '#f44336', SPORTS: '#00bcd4', THEATER: '#795548',
};

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { tickets, loading } = useSelector((state) => state.tickets);
  const { bookings } = useSelector((state) => state.bookings);

  useEffect(() => {
    dispatch(fetchTickets({ sort: 'rating' }));
    dispatch(fetchMyBookings());
    dispatch(fetchNotifications());
    dispatch(fetchUnreadCount());
  }, [dispatch]);

  if (loading && tickets.length === 0) return <Loading />;

  const stats = [
    { label: 'Available Tickets', value: tickets.filter(t => t.active).length, icon: <Search />, color: '#2196f3' },
    { label: 'My Bookings', value: bookings.length, icon: <ConfirmationNumber />, color: '#4caf50' },
    { label: 'Notifications', value: 0, icon: <Notifications />, color: '#ff9800' },
    { label: 'Categories', value: [...new Set(tickets.map(t => t.category))].length, icon: <TrendingUp />, color: '#9c27b0' },
  ];

  return (
    <Box p={3}>
      <Typography variant="h5" fontWeight={700} mb={1}>Welcome, {user?.name || 'User'}! 👋</Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>Find and book your next adventure</Typography>

      <Grid container spacing={2} mb={4}>
        {stats.map((s) => (
          <Grid item xs={6} md={3} key={s.label}>
            <Card sx={{ bgcolor: s.color, color: 'white' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Box sx={{ fontSize: 32, mb: 1 }}>{s.icon}</Box>
                <Typography variant="h4" fontWeight={700}>{s.value}</Typography>
                <Typography variant="caption">{s.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight={600}>Popular Tickets</Typography>
        <Button variant="outlined" size="small" onClick={() => navigate('/search')}>View All</Button>
      </Box>

      <Grid container spacing={2}>
        {tickets.slice(0, 6).map((ticket) => (
          <Grid item xs={12} sm={6} md={4} key={ticket.id}>
            <Card sx={{ cursor: 'pointer', '&:hover': { transform: 'translateY(-2px)', transition: '0.2s', boxShadow: 3 } }}
              onClick={() => navigate(`/search?ticket=${ticket.id}`)}>
              <CardMedia component="img" height="140" image={ticket.imageUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'}
                alt={ticket.title} />
              <CardContent sx={{ pb: '12px !important' }}>
                <Box display="flex" justifyContent="space-between" alignItems="start">
                  <Typography variant="subtitle1" fontWeight={600} noWrap>{ticket.title}</Typography>
                  <Chip label={ticket.category} size="small" sx={{ bgcolor: CATEGORY_COLORS[ticket.category] || '#666', color: 'white', fontSize: 10 }} />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {ticket.source && ticket.destination ? `${ticket.source} → ${ticket.destination}` : ticket.provider}
                </Typography>
                <Box display="flex" justifyContent="space-between" alignItems="center" mt={1}>
                  <Typography variant="h6" color="primary" fontWeight={700}>₹{ticket.price}</Typography>
                  <Box display="flex" alignItems="center" gap={0.5}>
                    <Rating value={ticket.rating} readOnly size="small" />
                    <Typography variant="caption">{ticket.rating}</Typography>
                  </Box>
                </Box>
                {ticket.travelDate && (
                  <Typography variant="caption" color="text.secondary">
                    {format(new Date(ticket.travelDate), 'MMM dd, yyyy')} · {ticket.departureTime?.substring(0, 5)}-{ticket.arrivalTime?.substring(0, 5)}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}