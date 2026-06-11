import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ticketApi, extractError } from '../utils/api';

export const fetchTickets = createAsyncThunk('tickets/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const { data } = await ticketApi.search(params || {});
    return data.data;
  } catch (err) {
    return rejectWithValue(extractError(err));
  }
});

export const fetchTicketById = createAsyncThunk('tickets/fetchById', async (id, { rejectWithValue }) => {
  try {
    const { data } = await ticketApi.getById(id);
    return data.data;
  } catch (err) {
    return rejectWithValue(extractError(err));
  }
});

export const fetchSeatLayout = createAsyncThunk('tickets/fetchSeatLayout', async (id, { rejectWithValue }) => {
  try {
    const { data } = await ticketApi.getSeatLayout(id);
    return data.data;
  } catch (err) {
    return rejectWithValue(extractError(err));
  }
});

export const createTicket = createAsyncThunk('tickets/create', async (ticketData, { rejectWithValue }) => {
  try {
    const { data } = await ticketApi.create(ticketData);
    return data.data;
  } catch (err) {
    return rejectWithValue(extractError(err));
  }
});

const ticketSlice = createSlice({
  name: 'tickets',
  initialState: {
    tickets: [],
    selectedTicket: null,
    seatLayout: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedTicket(state) {
      state.selectedTicket = null;
      state.seatLayout = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTickets.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTickets.fulfilled, (state, action) => { state.loading = false; state.tickets = action.payload || []; })
      .addCase(fetchTickets.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(fetchTicketById.pending, (state) => { state.loading = true; })
      .addCase(fetchTicketById.fulfilled, (state, action) => { state.loading = false; state.selectedTicket = action.payload; })
      .addCase(fetchTicketById.rejected, (state, action) => { state.loading = false; state.error = action.payload; })

      .addCase(fetchSeatLayout.pending, (state) => { state.loading = true; })
      .addCase(fetchSeatLayout.fulfilled, (state, action) => { state.loading = false; state.seatLayout = action.payload; })
      .addCase(fetchSeatLayout.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export const { clearSelectedTicket, clearError } = ticketSlice.actions;
export default ticketSlice.reducer;