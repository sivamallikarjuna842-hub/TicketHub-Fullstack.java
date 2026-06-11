import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../store/authSlice';
import { toast } from 'react-hot-toast';
import { Box, Card, CardContent, Typography, TextField, Button, Divider, Avatar, CircularProgress } from '@mui/material';

export default function Profile() {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [editing, setEditing] = useState(false);

  const handleSave = async () => {
    const result = await dispatch(updateProfile({ name, phone }));
    if (updateProfile.fulfilled.match(result)) {
      toast.success('Profile updated');
      setEditing(false);
    } else {
      toast.error(result.payload || 'Update failed');
    }
  };

  return (
    <Box p={3} maxWidth={600} mx="auto">
      <Card>
        <CardContent sx={{ textAlign: 'center' }}>
          <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: 'primary.main', fontSize: 32 }}>
            {user?.name?.charAt(0)?.toUpperCase()}
          </Avatar>
          <Typography variant="h5" fontWeight={700}>{user?.name}</Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>{user?.email}</Typography>
        </CardContent>
      </Card>

      <Card sx={{ mt: 2 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={600} mb={2}>Profile Details</Typography>
          <TextField fullWidth label="Name" value={name} onChange={(e) => setName(e.target.value)}
            disabled={!editing} margin="normal" />
          <TextField fullWidth label="Email" value={user?.email || ''} disabled margin="normal" />
          <TextField fullWidth label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)}
            disabled={!editing} margin="normal" />
          <TextField fullWidth label="Role" value={user?.role || ''} disabled margin="normal" />

          <Divider sx={{ my: 2 }} />

          {editing ? (
            <Box display="flex" gap={2}>
              <Button variant="contained" onClick={handleSave} disabled={loading}>
                {loading ? <CircularProgress size={20} /> : 'Save'}
              </Button>
              <Button variant="outlined" onClick={() => { setEditing(false); setName(user?.name); setPhone(user?.phone); }}>
                Cancel
              </Button>
            </Box>
          ) : (
            <Button variant="contained" onClick={() => setEditing(true)}>Edit Profile</Button>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}