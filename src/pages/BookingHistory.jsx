import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMyBookings, cancelBooking } from '../store/bookingSlice';
import Loading from '../components/Loading';
import { toast } from 'react-hot-toast';
import {
  Box, Card, CardContent, Typography, Chip, Button, Grid, IconButton,
} from '@mui/material';
import { ArrowBack, Receipt, Cancel } from '@mui/icons-material';
import { format } from 'date-fns';

const STATUS_COLORS = {
  PENDING: 'warning', CONFIRMED: 'success', CANCELLED: 'error', REFUNDED: 'info',
};

export default function BookingHistory() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { bookings, loading } = useSelector((state) => state.bookings);

  useEffect(() => {
    dispatch(fetchMyBookings());
  }, [dispatch]);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    const result = await dispatch(cancelBooking(id));
    if (cancelBooking.fulfilled.match(result)) {
      toast.success('Booking cancelled');
    } else {
      toast.error(result.payload || 'Cancellation failed');
    }
  };

  if (loading && bookings.length === 0) return <Loading />;

  return (
    <Box p={3}>
      <Box display="flex" alignItems="center" gap={1} mb={3}>
        <IconButton onClick={() => navigate(-1)}><ArrowBack /></IconButton>
        <Typography variant="h5" fontWeight={700}>My Bookings</Typography>
      </Box>

      {bookings.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Receipt sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
            <Typography color="text.secondary">No bookings yet</Typography>
            <Button variant="contained" sx={{ mt: 2 }} onClick={() => navigate('/search')}>Book a Ticket</Button>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={2}>
          {bookings.map((b) => (
            <Grid item xs={12} key={b.id}>
              <Card>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="start" mb={1}>
                    <Box>
                      <Typography variant="subtitle1" fontWeight={600}>{b.id}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {b.bookingDate && format(new Date(b.bookingDate), 'MMM dd, yyyy HH:mm')}
                      </Typography>
                    </Box>
                    <Chip label={b.status} size="small" color={STATUS_COLORS[b.status] || 'default'} />
                  </Box>
                  <Box display="flex" flexWrap="wrap" gap={2}>
                    <Typography variant="body2">Seats: <strong>{b.seatNumbers?.join(', ')}</strong></Typography>
                    <Typography variant="body2">Passengers: <strong>{b.passengerNames?.join(', ')}</strong></Typography>
                    <Typography variant="body2">Total: <strong>₹{b.totalAmount?.toFixed(2)}</strong></Typography>
                    {b.promoCode && <Chip label={`Promo: ${b.promoCode}`} size="small" color="success" variant="outlined" />}
                  </Box>
                  <Box display="flex" gap={1} mt={2}>
                    {b.status === 'CONFIRMED' && (
                      <Button size="small" variant="outlined" color="error" startIcon={<Cancel />}
                        onClick={() => handleCancel(b.id)}>Cancel</Button>
                    )}
                    {b.status === 'PENDING' && (
                      <Button size="small" variant="contained" onClick={() => navigate('/payment', { state: { booking: b } })}>
                        Pay ₹{b.totalAmount?.toFixed(2)}
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}