import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import ticketReducer from './ticketSlice';
import bookingReducer from './bookingSlice';
import notificationReducer from './notificationSlice';
import adminReducer from './adminSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    tickets: ticketReducer,
    bookings: bookingReducer,
    notifications: notificationReducer,
    admin: adminReducer,
  },
});

export default store;