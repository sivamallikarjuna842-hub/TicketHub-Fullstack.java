import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchNotifications, markRead, fetchUnreadCount } from '../store/notificationSlice';
import Loading from '../components/Loading';
import {
  Box, Card, CardContent, Typography, IconButton, Chip, Grid, Divider,
} from '@mui/material';
import { ArrowBack, Circle, MarkEmailRead } from '@mui/icons-material';
import { format } from 'date-fns';

const TYPE_COLORS = {
  BOOKING_CONFIRMATION: 'success', CANCELLATION: 'error', PAYMENT_SUCCESS: 'info',
  PAYMENT_FAILED: 'warning', INFO: 'primary', OTP: 'default',
};

export default function Notifications() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading } = useSelector((state) => state.notifications);

  useEffect(() => {
    dispatch(fetchNotifications());
    dispatch(fetchUnreadCount());
  }, [dispatch]);

  const handleRead = async (id) => {
    await dispatch(markRead(id));
    dispatch(fetchUnreadCount());
  };

  if (loading && items.length === 0) return <Loading />;

  return (
    <Box p={3} maxWidth={700} mx="auto">
      <Box display="flex" alignItems="center" gap={1} mb={3}>
        <IconButton onClick={() => navigate(-1)}><ArrowBack /></IconButton>
        <Typography variant="h5" fontWeight={700}>Notifications</Typography>
      </Box>

      {items.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Typography color="text.secondary">No notifications yet</Typography>
          </CardContent>
        </Card>
      ) : (
        <Box>
          {items.map((n) => (
            <Card key={n.id} sx={{ mb: 1, opacity: n.readFlag ? 0.7 : 1 }} onClick={() => !n.readFlag && handleRead(n.id)}>
              <CardContent sx={{ py: 1.5, cursor: 'pointer' }}>
                <Box display="flex" justifyContent="space-between" alignItems="start">
                  <Box display="flex" alignItems="center" gap={1} flexGrow={1}>
                    {!n.readFlag && <Circle sx={{ fontSize: 8, color: 'primary.main', mt: 0.5 }} />}
                    <Box flexGrow={1}>
                      <Typography variant="subtitle2" fontWeight={600}>{n.subject}</Typography>
                      <Typography variant="body2" color="text.secondary">{n.message}</Typography>
                    </Box>
                  </Box>
                  <Box textAlign="right" minWidth={80}>
                    <Chip label={n.type} size="small" color={TYPE_COLORS[n.type] || 'default'} sx={{ fontSize: 9, mb: 0.5 }} />
                    <Typography variant="caption" display="block" color="text.disabled">
                      {n.createdAt && format(new Date(n.createdAt), 'MMM dd')}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}