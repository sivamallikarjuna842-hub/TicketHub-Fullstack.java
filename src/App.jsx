import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { useState, useMemo } from 'react';
import store from './store';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SearchTickets from './pages/SearchTickets';
import SeatSelection from './pages/SeatSelection';
import BookingConfirmation from './pages/BookingConfirmation';
import Payment from './pages/Payment';
import Profile from './pages/Profile';
import BookingHistory from './pages/BookingHistory';
import Notifications from './pages/Notifications';
import AdminDashboard from './pages/AdminDashboard';
import PageTransition from './components/PageTransition';
import { useLocation } from 'react-router-dom';

function Layout({ darkMode, toggleDarkMode, children }) {
  const location = useLocation();
  return (
    <>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <PageTransition key={location.pathname}>{children}</PageTransition>
    </>
  );
}

function AppContent() {
  const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');

  const theme = useMemo(() => createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: { main: '#1976d2' },
      secondary: { main: '#dc004e' },
    },
    typography: { fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif' },
    shape: { borderRadius: 10 },
  }), [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    localStorage.setItem('darkMode', String(!darkMode));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<ProtectedRoute><Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Dashboard /></Layout></ProtectedRoute>} />
          <Route path="/search" element={<ProtectedRoute><Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><SearchTickets /></Layout></ProtectedRoute>} />
          <Route path="/seats/:id" element={<ProtectedRoute><Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><SeatSelection /></Layout></ProtectedRoute>} />
          <Route path="/booking-confirm" element={<ProtectedRoute><Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><BookingConfirmation /></Layout></ProtectedRoute>} />
          <Route path="/payment" element={<ProtectedRoute><Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Payment /></Layout></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Profile /></Layout></ProtectedRoute>} />
          <Route path="/bookings" element={<ProtectedRoute><Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><BookingHistory /></Layout></ProtectedRoute>} />
          <Route path="/history" element={<ProtectedRoute><Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><BookingHistory /></Layout></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><Notifications /></Layout></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><Layout darkMode={darkMode} toggleDarkMode={toggleDarkMode}><AdminDashboard /></Layout></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}