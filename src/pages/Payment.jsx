import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { processPayment } from '../store/bookingSlice';
import { toast } from 'react-hot-toast';
import {
  Box, Card, CardContent, Typography, Button, TextField, Grid, Stepper, Step, StepLabel,
  FormControl, InputLabel, Select, MenuItem, Divider, Alert, CircularProgress,
} from '@mui/material';

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.bookings);
  const booking = location.state?.booking;

  const [method, setMethod] = useState('CREDIT_CARD');
  const [cardNumber, setCardNumber] = useState('4111111111111111');
  const [upiId, setUpiId] = useState('user@upi');

  if (!booking) {
    return (
      <Box p={3} textAlign="center">
        <Typography variant="h6">No booking to pay for</Typography>
        <Button onClick={() => navigate('/search')} variant="contained" sx={{ mt: 2 }}>Search Tickets</Button>
      </Box>
    );
  }

  const handlePay = async () => {
    const details = method === 'UPI' ? { upiId } : { cardNumber };
    const result = await dispatch(processPayment({
      bookingId: booking.id,
      amount: booking.totalAmount,
      method,
      details,
    }));
    if (processPayment.fulfilled.match(result)) {
      const payData = result.payload;
      if (payData.success) {
        toast.success('Payment successful! Booking confirmed.');
        navigate(`/bookings`);
      } else {
        toast.error('Payment failed. Please try again.');
      }
    } else {
      toast.error(result.payload || 'Payment failed');
    }
  };

  return (
    <Box p={3} maxWidth={600} mx="auto">
      <Stepper activeStep={2} sx={{ mb: 3 }}>
        <Step><StepLabel>Seats</StepLabel></Step>
        <Step><StepLabel>Review</StepLabel></Step>
        <Step><StepLabel>Payment</StepLabel></Step>
      </Stepper>

      <Card>
        <CardContent>
          <Typography variant="h5" fontWeight={700} mb={3}>💳 Payment</Typography>

          <Box mb={3} p={2} bgcolor="grey.50" borderRadius={1}>
            <Typography variant="subtitle2" color="text.secondary">Booking: {booking.id}</Typography>
            <Typography variant="h5" color="primary" fontWeight={700} mt={1}>₹{booking.totalAmount?.toFixed(2)}</Typography>
          </Box>

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Payment Method</InputLabel>
            <Select value={method} label="Payment Method" onChange={(e) => setMethod(e.target.value)}>
              <MenuItem value="CREDIT_CARD">Credit Card</MenuItem>
              <MenuItem value="DEBIT_CARD">Debit Card</MenuItem>
              <MenuItem value="UPI">UPI</MenuItem>
              <MenuItem value="NET_BANKING">Net Banking</MenuItem>
            </Select>
          </FormControl>

          {method === 'UPI' ? (
            <TextField fullWidth label="UPI ID" value={upiId} onChange={(e) => setUpiId(e.target.value)} sx={{ mb: 2 }} />
          ) : (
            <TextField fullWidth label="Card Number" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} sx={{ mb: 2 }} />
          )}

          <Alert severity="info" sx={{ mb: 2 }}>
            <strong>Test Mode:</strong> Any card/UPI works. Cards ending in "0000" or UPI with "@fail" will fail.
          </Alert>

          <Button fullWidth variant="contained" size="large" onClick={handlePay} disabled={loading}>
            {loading ? <CircularProgress size={24} /> : `Pay ₹${booking.totalAmount?.toFixed(2)}`}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}