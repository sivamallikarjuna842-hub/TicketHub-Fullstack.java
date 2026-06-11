import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../store/authSlice';
import { toast } from 'react-hot-toast';
import {
  Box, Card, CardContent, TextField, Typography, Button, Alert, CircularProgress,
} from '@mui/material';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      toast.success('Welcome back!');
      navigate('/dashboard');
    } else {
      toast.error(result.payload || 'Login failed');
    }
  };

  return (
<Box
      minHeight="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bgcolor="transparent"
      sx={{
        px: 2,
        background:
          "radial-gradient(900px circle at 20% 0%, rgba(124, 58, 237, 0.28), transparent 55%), radial-gradient(800px circle at 90% 10%, rgba(6, 182, 212, 0.18), transparent 55%), linear-gradient(180deg, var(--bg0), var(--bg1))",
      }}
    >
<Card
        className="glass-soft bb-card-hover bbx-anim-in"
        sx={{
          maxWidth: 420,
          width: '90%',
          p: 2.5,
          borderRadius: 4,
        }}
      >
        <CardContent>
<Typography
              variant="h4"
              fontWeight={800}
              textAlign="center"
              gutterBottom
              sx={{
                letterSpacing: 0.2,
                background: 'linear-gradient(90deg, #7c3aed, #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 12px 28px rgba(124,58,237,0.35))',
              }}
            >
              🎫 TicketHub
            </Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center" mb={3}>
            Sign in to your account
          </Typography>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <form onSubmit={handleSubmit}>
            <TextField fullWidth label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              margin="normal" required autoFocus />
            <TextField fullWidth label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              margin="normal" required />
<Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              sx={{
                mt: 2,
                py: 1.2,
                borderRadius: 3,
                background: 'linear-gradient(90deg, #7c3aed, #a855f7)',
                boxShadow: '0 18px 40px rgba(124,58,237,0.35)',
                '&:hover': {
                  background: 'linear-gradient(90deg, #6d28d9, #9333ea)',
                  boxShadow: '0 22px 55px rgba(124,58,237,0.45)',
                },
              }}
            >
              {loading ? <CircularProgress size={24} /> : 'Sign In'}
            </Button>
          </form>
          <Box textAlign="center" mt={2}>
            <Typography variant="body2">
              Don't have an account? <Link to="/register" style={{ color: '#1976d2' }}>Register</Link>
            </Typography>
          </Box>
<Box
            mt={2}
            p={1.5}
            sx={{
              borderRadius: 2,
              border: '1px solid rgba(124,58,237,0.28)',
              background: 'rgba(124,58,237,0.10)',
            }}
          >
            <Typography variant="caption" color="text.secondary" display="block" fontWeight={600}>Demo Credentials:</Typography>
            <Typography variant="caption" color="text.secondary" display="block">Admin: admin@tickethub.com / password123</Typography>
            <Typography variant="caption" color="text.secondary" display="block">User: user@tickethub.com / password123</Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}