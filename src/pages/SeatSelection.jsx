import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTicketById, fetchSeatLayout } from '../store/ticketSlice';
import { toast } from 'react-hot-toast';
import Loading from '../components/Loading';
import {
  Box, Grid, Card, CardContent, Typography, Chip, Button, Dialog, DialogTitle,
  DialogContent, TextField, IconButton, Stepper, Step, StepLabel, Paper,
} from '@mui/material';
import { ArrowBack, Close } from '@mui/icons-material';

export default function SeatSelection() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedTicket, seatLayout, loading } = useSelector((state) => state.tickets);
  const [selected, setSelected] = useState([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [passengers, setPassengers] = useState({});

  useEffect(() => {
    dispatch(fetchTicketById(id));
    dispatch(fetchSeatLayout(id));
  }, [dispatch, id]);

  const toggleSeat = (label) => {
    if (selected.includes(label)) {
      setSelected(selected.filter((s) => s !== label));
    } else {
      if (selected.length >= 6) { toast.error('Max 6 seats per booking'); return; }
      setSelected([...selected, label]);
    }
  };

  const totalFare = selected.reduce((sum, label) => {
    const seat = seatLayout?.seats?.find((s) => s.label === label);
    return sum + (seat?.price || 0);
  }, 0);

  const openCheckout = () => {
    if (selected.length === 0) { toast.error('Select at least one seat'); return; }
    const p = {};
    selected.forEach((s) => { p[s] = { name: '', age: 25, gender: 'M' }; });
    setPassengers(p);
    setCheckoutOpen(true);
  };

  const handleBook = async () => {
    const allFilled = selected.every((s) => passengers[s]?.name?.trim());
    if (!allFilled) { toast.error('Fill passenger details for all seats'); return; }
    navigate('/booking-confirm', {
      state: {
        ticketId: id,
        seatNumbers: selected,
        passengers: selected.map((s) => passengers[s]),
        promoCode: promoCode || undefined,
        totalFare,
        ticket: selectedTicket,
      },
    });
  };

  if (loading && !seatLayout) return <Loading />;

  return (
    <Box p={3}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <IconButton onClick={() => navigate(-1)}><ArrowBack /></IconButton>
        <Typography variant="h5" fontWeight={700}>{selectedTicket?.title || 'Select Seats'}</Typography>
      </Box>

      {selectedTicket && (
        <Paper sx={{ p: 2, mb: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                {selectedTicket.source} → {selectedTicket.destination} · {selectedTicket.category}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {selectedTicket.travelDate} · {selectedTicket.departureTime} - {selectedTicket.arrivalTime}
              </Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography variant="caption" color="text.secondary">Provider</Typography>
              <Typography variant="body2" fontWeight={600}>{selectedTicket.provider}</Typography>
            </Grid>
            <Grid item xs={6} md={3} textAlign="right">
              <Typography variant="caption" color="text.secondary">Available</Typography>
              <Typography variant="body2" fontWeight={600}>{selectedTicket.availableSeats} / {selectedTicket.totalSeats}</Typography>
            </Grid>
          </Grid>
        </Paper>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} mb={2}>Select Seats</Typography>
              <Box display="flex" gap={2} mb={2}>
                <Chip icon={<Box sx={{ width: 20, height: 20, bgcolor: '#4caf50', borderRadius: 0.5 }} />} label="Available" size="small" />
                <Chip icon={<Box sx={{ width: 20, height: 20, bgcolor: '#1976d2', borderRadius: 0.5 }} />} label="Selected" size="small" />
                <Chip icon={<Box sx={{ width: 20, height: 20, bgcolor: '#ccc', borderRadius: 0.5 }} />} label="Booked" size="small" />
                <Chip icon={<Box sx={{ width: 20, height: 20, bgcolor: '#ff9800', borderRadius: 0.5 }} />} label="VIP" size="small" />
                <Chip icon={<Box sx={{ width: 20, height: 20, bgcolor: '#9c27b0', borderRadius: 0.5 }} />} label="Premium" size="small" />
              </Box>
              <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${seatLayout?.cols || 10}, 1fr)`, gap: 0.5, maxWidth: 500 }}>
                {seatLayout?.seats?.map((seat) => (
                  <Box key={seat.seatId} onClick={() => seat.available && toggleSeat(seat.label)}
                    sx={{
                      p: 0.5, textAlign: 'center', cursor: seat.available ? 'pointer' : 'not-allowed',
                      bgcolor: !seat.available ? '#e0e0e0' : selected.includes(seat.label) ? '#1976d2' :
                               seat.category === 'VIP' ? '#ff9800' : seat.category === 'PREMIUM' ? '#9c27b0' : '#4caf50',
                      color: 'white', borderRadius: 0.5, fontSize: 10, fontWeight: 600,
                      '&:hover': seat.available ? { opacity: 0.8 } : {},
                    }}>
                    {seat.label}
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ position: 'sticky', top: 80 }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} mb={2}>Booking Summary</Typography>
              {selected.length === 0 ? (
                <Typography variant="body2" color="text.secondary">Select seats to continue</Typography>
              ) : (
                <>
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography variant="body2">Seats ({selected.length})</Typography>
                    <Typography variant="body2" fontWeight={600}>{selected.join(', ')}</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography variant="body2">Seat Fare</Typography>
                    <Typography variant="body2" fontWeight={600}>₹{totalFare.toFixed(2)}</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between" mb={2}>
                    <Typography variant="body2">GST (5%)</Typography>
                    <Typography variant="body2" fontWeight={600}>₹{(totalFare * 0.05).toFixed(2)}</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between" mb={2} pt={1} sx={{ borderTop: 1, borderColor: 'divider' }}>
                    <Typography variant="subtitle1" fontWeight={700}>Total</Typography>
                    <Typography variant="subtitle1" fontWeight={700} color="primary">
                      ₹{(totalFare + totalFare * 0.05).toFixed(2)}
                    </Typography>
                  </Box>
                  <Button fullWidth variant="contained" onClick={openCheckout}>
                    Proceed to Booking
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <span>Passenger Details</span>
            <IconButton onClick={() => setCheckoutOpen(false)}><Close /></IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selected.map((seat, i) => (
            <Box key={seat} mb={2} p={1.5} sx={{ bgcolor: 'grey.50', borderRadius: 1 }}>
              <Typography variant="subtitle2" fontWeight={600} mb={1}>Seat {seat}</Typography>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <TextField size="small" fullWidth label="Name" value={passengers[seat]?.name || ''}
                    onChange={(e) => setPassengers({ ...passengers, [seat]: { ...passengers[seat], name: e.target.value } })} />
                </Grid>
                <Grid item xs={3}>
                  <TextField size="small" fullWidth label="Age" type="number" value={passengers[seat]?.age || 25}
                    onChange={(e) => setPassengers({ ...passengers, [seat]: { ...passengers[seat], age: parseInt(e.target.value) } })} />
                </Grid>
                <Grid item xs={3}>
                  <TextField size="small" fullWidth label="Gender" value={passengers[seat]?.gender || 'M'}
                    onChange={(e) => setPassengers({ ...passengers, [seat]: { ...passengers[seat], gender: e.target.value } })} />
                </Grid>
              </Grid>
            </Box>
          ))}
          <TextField fullWidth size="small" label="Promo Code (optional)" value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)} sx={{ mb: 2 }} />
          <Box display="flex" justifyContent="space-between" mb={2}>
            <Typography variant="subtitle1">Total: ₹{(totalFare + totalFare * 0.05).toFixed(2)}</Typography>
          </Box>
          <Button fullWidth variant="contained" size="large" onClick={handleBook}>Continue to Payment</Button>
        </DialogContent>
      </Dialog>
    </Box>
  );
}