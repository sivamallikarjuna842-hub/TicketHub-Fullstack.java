import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createBooking } from '../store/bookingSlice';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import Loading from '../components/Loading';
import {
  Box, Card, CardContent, Typography, Button, Divider, Grid, Chip, Stepper, Step, StepLabel,
} from '@mui/material';

export default function BookingConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.bookings);
  const [bookingResult, setBookingResult] = useState(null);
  const data = location.state;

  useEffect(() => {
    if (!data) { navigate('/search'); return; }
    const doBooking = async () => {
      const result = await dispatch(createBooking({
        ticketId: data.ticketId,
        seatNumbers: data.seatNumbers,
        passengers: data.passengers,
        promoCode: data.promoCode,
      }));
      if (createBooking.fulfilled.match(result)) {
        setBookingResult(result.payload);
        toast.success('Booking created! Proceed to payment.');
      } else {
        toast.error(result.payload || 'Booking failed');
      }
    };
    doBooking();
  }, [dispatch, data, navigate]);

  if (loading || !bookingResult) return <Loading message="Creating booking..." />;

  return (
    <Box p={3} maxWidth={600} mx="auto">
      <Stepper activeStep={1} sx={{ mb: 3 }}>
        <Step><StepLabel>Seats</StepLabel></Step>
        <Step><StepLabel>Review</StepLabel></Step>
        <Step><StepLabel>Payment</StepLabel></Step>
      </Stepper>

      <Card>
        <CardContent>
          <Typography variant="h5" fontWeight={700} textAlign="center" gutterBottom>🎉 Booking Created!</Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center" mb={3}>
            Booking ID: <strong>{bookingResult.id}</strong>
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="caption" color="text.secondary">Seats</Typography>
              <Typography variant="body2" fontWeight={600}>{bookingResult.seatNumbers?.join(', ')}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" color="text.secondary">Status</Typography>
              <Chip label={bookingResult.status} size="small" color={bookingResult.status === 'PENDING' ? 'warning' : 'success'} />
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" color="text.secondary">Base Fare</Typography>
              <Typography variant="body2">₹{bookingResult.baseFare?.toFixed(2)}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="caption" color="text.secondary">Taxes</Typography>
              <Typography variant="body2">₹{bookingResult.taxes?.toFixed(2)}</Typography>
            </Grid>
            {bookingResult.discount > 0 && (
              <Grid item xs={6}>
                <Typography variant="caption" color="text.secondary">Discount</Typography>
                <Typography variant="body2" color="success.main">-₹{bookingResult.discount?.toFixed(2)}</Typography>
              </Grid>
            )}
            <Grid item xs={6}>
              <Typography variant="caption" color="text.secondary">Total</Typography>
              <Typography variant="h6" color="primary" fontWeight={700}>₹{bookingResult.totalAmount?.toFixed(2)}</Typography>
            </Grid>
          </Grid>

          <Divider sx={{ my: 2 }} />

          <Typography variant="body2" color="text.secondary" mb={2}>
            Your booking is <strong>PENDING</strong>. Complete payment to confirm.
          </Typography>

          <Button fullWidth variant="contained" size="large" onClick={() => navigate('/payment', { state: { booking: bookingResult } })}>
            Proceed to Payment ₹{bookingResult.totalAmount?.toFixed(2)}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}