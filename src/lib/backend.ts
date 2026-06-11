// Frontend API wrapper for the Java backend

export type EventCategory = 'Movie' | 'Concert' | 'Sports' | 'Theater';
export type TicketStatus = 'active' | 'cancelled';

export interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  category: EventCategory;
  description: string;
  price: number;
  rating: number;
  totalSeats: number;
  availableSeats: number;
  image: string;
}

export interface Ticket {
  id: string;
  eventId: string;
  eventName: string;
  userId: string;
  seatNumber: string;
  price: number;
  bookingDate: string;
  status: TicketStatus;
  qrCode: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  tickets: string[];
  vipMember: boolean;
}

export interface Booking {
  eventId: string;
  seats: string[];
  userId: string;
  vipPriority: boolean;
}

export interface BookingResponse {
  success: boolean;
  ticketIds: string[];
  message: string;
}

export interface CancelResponse {
  success: boolean;
  message: string;
}

const API_BASE = '/api';

const sampleEvents: Event[] = [
  {
    id: 'evt-001',
    name: 'Avengers: Endgame',
    date: '2024-12-25',
    time: '19:00',
    location: 'Multiplex Cinema - Screen 1',
    category: 'Movie',
    description: 'The final epic chapter in the Avengers saga',
    price: 150,
    rating: 9.2,
    totalSeats: 100,
    availableSeats: 45,
    image: 'https://via.placeholder.com/300x400?text=Avengers',
  },
  {
    id: 'evt-002',
    name: 'The Rolling Stones Live',
    date: '2024-12-28',
    time: '20:00',
    location: 'Grand Concert Hall',
    category: 'Concert',
    description: 'Live performance by legendary rock band',
    price: 500,
    rating: 9.8,
    totalSeats: 500,
    availableSeats: 120,
    image: 'https://via.placeholder.com/300x400?text=Stones',
  },
  {
    id: 'evt-003',
    name: 'FIFA World Cup Final',
    date: '2024-12-20',
    time: '18:00',
    location: 'National Stadium',
    category: 'Sports',
    description: 'Watch the ultimate football championship',
    price: 800,
    rating: 9.5,
    totalSeats: 80000,
    availableSeats: 15000,
    image: 'https://via.placeholder.com/300x400?text=World+Cup',
  },
  {
    id: 'evt-004',
    name: 'Hamlet - Shakespeare Classic',
    date: '2024-12-22',
    time: '19:30',
    location: 'Royal Theater',
    category: 'Theater',
    description: 'Timeless tragic masterpiece',
    price: 200,
    rating: 8.9,
    totalSeats: 250,
    availableSeats: 60,
    image: 'https://via.placeholder.com/300x400?text=Hamlet',
  },
  {
    id: 'evt-005',
    name: 'Dune: Part Two',
    date: '2024-12-26',
    time: '20:30',
    location: 'Multiplex Cinema - Screen 2',
    category: 'Movie',
    description: 'Epic sci-fi sequel',
    price: 180,
    rating: 8.5,
    totalSeats: 120,
    availableSeats: 32,
    image: 'https://via.placeholder.com/300x400?text=Dune',
  },
  {
    id: 'evt-006',
    name: 'Jazz Night: Miles Davis Tribute',
    date: '2024-12-29',
    time: '21:00',
    location: 'Blue Note Lounge',
    category: 'Concert',
    description: 'Tribute to jazz legend Miles Davis',
    price: 250,
    rating: 9.1,
    totalSeats: 200,
    availableSeats: 45,
    image: 'https://via.placeholder.com/300x400?text=Jazz',
  },
];

const buildSeatLayout = (totalSeats: number) => {
  const layout: { seatId: number; available: boolean; row: number; col: number }[] = [];
  const cols = 10;
  const rows = Math.ceil(totalSeats / cols);

  for (let i = 1; i <= totalSeats; i++) {
    const row = Math.floor((i - 1) / cols);
    const col = (i - 1) % cols;
    layout.push({ seatId: i, available: true, row, col });
  }

  return layout;
};

const getSampleEvent = (eventId: string) => sampleEvents.find((event) => event.id === eventId);

const normalizeCategory = (raw?: string): EventCategory => {
  if (!raw) return 'Movie';
  const normalized = raw.toLowerCase().replace(/^[a-z]/, (c) => c.toUpperCase());
  if (normalized === 'Movie' || normalized === 'Concert' || normalized === 'Sports' || normalized === 'Theater') {
    return normalized as EventCategory;
  }
  return 'Movie';
};

const normalizeTicketStatus = (raw?: string): TicketStatus => {
  if (!raw) return 'active';
  return raw.toLowerCase() === 'cancelled' ? 'cancelled' : 'active';
};

const mapEvent = (raw: any): Event => ({
  id: String(raw.id),
  name: String(raw.name),
  date: String(raw.date),
  time: String(raw.time),
  location: String(raw.location),
  category: normalizeCategory(raw.category),
  description: String(raw.description),
  price: Number(raw.price),
  rating: Number(raw.rating),
  totalSeats: Number(raw.totalSeats),
  availableSeats: Number(raw.availableSeats),
  image: String(raw.image),
});

const mapTicket = (raw: any): Ticket => ({
  id: String(raw.id),
  eventId: String(raw.eventId),
  eventName: String(raw.eventName),
  userId: String(raw.userId),
  seatNumber: String(raw.seatNumber),
  price: Number(raw.price),
  bookingDate: String(raw.bookingDate),
  status: normalizeTicketStatus(raw.status),
  qrCode: String(raw.qrCode),
});

const apiFetch = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API error ${res.status}: ${body}`);
  }

  if (res.status === 204) {
    return null as unknown as T;
  }

  return (await res.json()) as T;
};

export const backend = {
  getAllEvents: async (): Promise<Event[]> => {
    try {
      const events = await apiFetch<any[]>('/events');
      return events.map(mapEvent);
    } catch (error) {
      console.warn('Unable to load events from backend, using sample events', error);
      return sampleEvents;
    }
  },

  getEvent: async (eventId: string): Promise<Event | null> => {
    try {
      const event = await apiFetch<any>(`/events/${encodeURIComponent(eventId)}`);
      return event ? mapEvent(event) : null;
    } catch (error: any) {
      if (error.message.startsWith('API error 404')) {
        return null;
      }
      const sample = getSampleEvent(eventId);
      return sample ?? null;
    }
  },

  searchEvents: async (query: string): Promise<Event[]> => {
    try {
      const events = await apiFetch<any[]>(`/events/search?q=${encodeURIComponent(query)}`);
      return events.map(mapEvent);
    } catch (error) {
      const lowerQuery = query.toLowerCase();
      return sampleEvents.filter(
        (event) =>
          event.name.toLowerCase().includes(lowerQuery) ||
          event.location.toLowerCase().includes(lowerQuery) ||
          event.category.toLowerCase().includes(lowerQuery)
      );
    }
  },

  getEventsByCategory: async (category: string): Promise<Event[]> => {
    try {
      const events = await apiFetch<any[]>(`/events/category/${encodeURIComponent(category.toUpperCase())}`);
      return events.map(mapEvent);
    } catch (error) {
      return sampleEvents.filter((event) => event.category === category);
    }
  },

  getAvailableSeats: async (eventId: string): Promise<number[]> => {
    try {
      return await apiFetch<number[]>(`/events/${encodeURIComponent(eventId)}/seats/available`);
    } catch (error) {
      const sample = getSampleEvent(eventId);
      if (!sample) throw error;
      return Array.from({ length: sample.totalSeats }, (_, i) => i + 1);
    }
  },

  getSeatLayout: async (eventId: string): Promise<{ seatId: number; available: boolean; row: number; col: number }[]> => {
    try {
      return await apiFetch<{ seatId: number; available: boolean; row: number; col: number }[]>(`/events/${encodeURIComponent(eventId)}/seats/layout`);
    } catch (error) {
      const sample = getSampleEvent(eventId);
      if (!sample) throw error;
      return buildSeatLayout(sample.totalSeats);
    }
  },

  bookTickets: async (booking: Booking): Promise<BookingResponse> => {
    return apiFetch<BookingResponse>('/book', {
      method: 'POST',
      body: JSON.stringify(booking),
    });
  },

  getUserTickets: async (userId: string): Promise<Ticket[]> => {
    const tickets = await apiFetch<any[]>(`/users/${encodeURIComponent(userId)}/tickets`);
    return tickets.map(mapTicket);
  },

  cancelTicket: async (ticketId: string): Promise<CancelResponse> => {
    return apiFetch<CancelResponse>(`/tickets/${encodeURIComponent(ticketId)}/cancel`, {
      method: 'POST',
    });
  },
};
