import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTickets, fetchTicketById } from '../store/ticketSlice';
import Loading from '../components/Loading';
import {
  Box, Grid, Card, CardContent, CardMedia, Typography, Chip, Button, TextField,
  Rating, Select, MenuItem, FormControl, InputLabel, Slider, Stack,
} from '@mui/material';
import { format } from 'date-fns';

const CATEGORIES = ['', 'MOVIE', 'BUS', 'TRAIN', 'FLIGHT', 'EVENT', 'CONCERT', 'SPORTS', 'THEATER'];
const CATEGORY_COLORS = {
  MOVIE: '#e91e63', BUS: '#4caf50', TRAIN: '#ff9800', FLIGHT: '#2196f3',
  EVENT: '#9c27b0', CONCERT: '#f44336', SPORTS: '#00bcd4', THEATER: '#795548',
};

export default function SearchTickets() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({ q: '', source: '', destination: '', category: '', sort: 'rating', minPrice: 0, maxPrice: 100000 });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { tickets, loading } = useSelector((state) => state.tickets);

  useEffect(() => {
    dispatch(fetchTickets(filters));
  }, [dispatch, filters]);

  useEffect(() => {
    const ticketId = searchParams.get('ticket');
    if (ticketId) {
      dispatch(fetchTicketById(ticketId));
      navigate(`/seats/${ticketId}`);
    }
  }, [searchParams, dispatch, navigate]);

  return (
    <Box p={3}>
      <Typography variant="h5" fontWeight={700} mb={3}>🔍 Search Tickets</Typography>

      <Card sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={3}>
            <TextField fullWidth size="small" label="Search" value={filters.q}
              onChange={(e) => setFilters({ ...filters, q: e.target.value })} placeholder="Title, provider..." />
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <TextField fullWidth size="small" label="From" value={filters.source}
              onChange={(e) => setFilters({ ...filters, source: e.target.value })} />
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <TextField fullWidth size="small" label="To" value={filters.destination}
              onChange={(e) => setFilters({ ...filters, destination: e.target.value })} />
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Category</InputLabel>
              <Select value={filters.category} label="Category"
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
                <MenuItem value="">All</MenuItem>
                {CATEGORIES.filter(Boolean).map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={6} sm={3} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel>Sort</InputLabel>
              <Select value={filters.sort} label="Sort"
                onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
                <MenuItem value="rating">Top Rated</MenuItem>
                <MenuItem value="price_asc">Price: Low-High</MenuItem>
                <MenuItem value="price_desc">Price: High-Low</MenuItem>
                <MenuItem value="date">Date</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={1}>
            <Button fullWidth variant="contained" onClick={() => setFilters({ ...filters })}>Search</Button>
          </Grid>
        </Grid>
      </Card>

      {loading ? <Loading /> : (
        <Grid container spacing={2}>
          {tickets.map((ticket) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={ticket.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia component="img" height="140" image={ticket.imageUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'} alt={ticket.title} />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="start" mb={0.5}>
                    <Typography variant="subtitle1" fontWeight={600} noWrap>{ticket.title}</Typography>
                    <Chip label={ticket.category} size="small" sx={{ bgcolor: CATEGORY_COLORS[ticket.category] || '#666', color: 'white', fontSize: 10 }} />
                  </Box>
                  <Typography variant="body2" color="text.secondary" mb={1}>
                    {ticket.source && ticket.destination ? `${ticket.source} → ${ticket.destination}` : ticket.provider}
                  </Typography>
                  {ticket.travelDate && (
                    <Typography variant="caption" display="block" color="text.secondary" mb={1}>
                      {format(new Date(ticket.travelDate), 'MMM dd, yyyy')} · {ticket.departureTime?.substring(0, 5)}-{ticket.arrivalTime?.substring(0, 5)}
                    </Typography>
                  )}
                  <Box display="flex" alignItems="center" gap={0.5} mb={1}>
                    <Rating value={ticket.rating} readOnly size="small" />
                    <Typography variant="caption">{ticket.rating}</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                      {ticket.availableSeats}/{ticket.totalSeats} seats
                    </Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mt="auto">
                    <Typography variant="h6" color="primary" fontWeight={700}>₹{ticket.price}</Typography>
                    <Button variant="contained" size="small" onClick={() => navigate(`/seats/${ticket.id}`)}
                      disabled={ticket.availableSeats <= 0}>
                      {ticket.availableSeats > 0 ? 'Book Now' : 'Sold Out'}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
          {tickets.length === 0 && (
            <Grid item xs={12}>
              <Typography textAlign="center" color="text.secondary" py={4}>No tickets found</Typography>
            </Grid>
          )}
        </Grid>
      )}
    </Box>
  );
}