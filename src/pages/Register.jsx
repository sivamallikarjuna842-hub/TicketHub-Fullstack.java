import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register, clearError } from '../store/authSlice';
import { toast } from 'react-hot-toast';
import { Box, Card, CardContent, TextField, Typography, Button, Alert, CircularProgress, Select, MenuItem, FormControl, InputLabel } from '@mui/material';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    const result = await dispatch(register(form));
    if (register.fulfilled.match(result)) {
      toast.success('Account created!');
      navigate('/dashboard');
    } else {
      toast.error(result.payload || 'Registration failed');
    }
  };

  return (
    <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center" bgcolor="background.default">
      <Card sx={{ maxWidth: 440, width: '90%', p: 2 }}>
        <CardContent>
          <Typography variant="h4" fontWeight={700} textAlign="center" gutterBottom>🎫 TicketHub</Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center" mb={3}>Create your account</Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <form onSubmit={handleSubmit}>
            <TextField fullWidth label="Full Name" name="name" value={form.name} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="Email" name="email" type="email" value={form.email} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="Phone" name="phone" value={form.phone} onChange={handleChange} margin="normal" />
            <TextField fullWidth label="Password" name="password" type="password" value={form.password} onChange={handleChange} margin="normal" required />
            <Button fullWidth type="submit" variant="contained" size="large" disabled={loading} sx={{ mt: 2, py: 1.2 }}>
              {loading ? <CircularProgress size={24} /> : 'Create Account'}
            </Button>
          </form>
          <Box textAlign="center" mt={2}>
            <Typography variant="body2">Already have an account? <Link to="/login" style={{ color: '#1976d2' }}>Sign In</Link></Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}