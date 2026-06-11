import { useEffect, useState } from 'react';
import { Event, Ticket, backend } from './lib/backend';
import { EventBrowser } from './components/EventBrowser';
import { SeatSelector } from './components/SeatSelector';
import { BookingConfirmation } from './components/BookingConfirmation';
import { MyTickets } from './components/MyTickets';
import { TicketIcon, User } from 'lucide-react';

type AppScreen = 'home' | 'seats' | 'confirmation' | 'mytickets';

interface AppState {
  screen: AppScreen;
  selectedEvent?: Event;
  bookedTickets?: Ticket[];
  userId: string;
  refreshKey: number;
}

export default function App() {
  const [state, setState] = useState<AppState>({
    screen: 'home',
    userId: 'user-001', // Default user
    refreshKey: 0,
  });
  const [userTickets, setUserTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    let mounted = true;
    backend
      .getUserTickets(state.userId)
      .then((tickets) => {
        if (mounted) {
          setUserTickets(tickets);
        }
      })
      .catch((error) => {
        console.error(error);
      });

    return () => {
      mounted = false;
    };
  }, [state.userId, state.refreshKey]);

  const handleSelectEvent = (event: Event) => {
    setState({
      ...state,
      screen: 'seats',
      selectedEvent: event,
    });
  };

  const handleBooking = async (seats: string[], vipPriority: boolean) => {
    if (!state.selectedEvent) return;

    try {
      const result = await backend.bookTickets({
        eventId: state.selectedEvent.id,
        seats,
        userId: state.userId,
        vipPriority,
      });

      if (result.success) {
        const allUserTickets = await backend.getUserTickets(state.userId);
        setUserTickets(allUserTickets);
        const newTickets = allUserTickets.filter((t) =>
          result.ticketIds.includes(t.id)
        );

        setState({
          ...state,
          screen: 'confirmation',
          bookedTickets: newTickets,
        });
      } else {
        alert(result.message);
      }
    } catch (error: any) {
      alert(`Booking failed: ${error?.message || 'Unknown error'}`);
    }
  };

  const handleBack = () => {
    setState({
      ...state,
      screen: 'home',
      selectedEvent: undefined,
    });
  };

  const handleContinueShopping = () => {
    setState({
      ...state,
      screen: 'home',
      selectedEvent: undefined,
      bookedTickets: undefined,
      refreshKey: state.refreshKey + 1,
    });
  };

  const handleViewMyTickets = () => {
    setState({
      ...state,
      screen: 'mytickets',
    });
  };

  const handleBackFromTickets = () => {
    setState({
      ...state,
      screen: 'home',
    });
  };

  const handleChangeUser = () => {
    const newUserId = state.userId === 'user-001' ? 'user-002' : 'user-001';
    setState({
      ...state,
      userId: newUserId,
      screen: 'home',
    });
  };

  // Top Navigation Bar
  const renderNavBar = () => {
    const isHome = state.screen === 'home';
    const tickets = userTickets;
    const userData = state.userId === 'user-001' ? 'John Doe' : 'Jane Smith';

    return (
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-emerald-700 to-green-700 rounded-lg p-2">
              <TicketIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">TicketHub</h1>
              <p className="text-xs text-gray-600">Book Your Next Experience</p>
            </div>
          </div>

          {isHome && (
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">{userData}</p>
                <p className="text-xs text-gray-600">{tickets.length} Booking(s)</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleViewMyTickets}
                  className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  My Tickets ({tickets.length})
                </button>
                <button
                  onClick={handleChangeUser}
                  className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-900 px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  <User className="h-4 w-4" />
                  Switch User
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {renderNavBar()}
      
      <div className="pt-24">
        {state.screen === 'home' && (
          <EventBrowser onSelectEvent={handleSelectEvent} refreshKey={state.refreshKey} />
        )}

        {state.screen === 'seats' && state.selectedEvent && (
          <SeatSelector
            event={state.selectedEvent}
            onBooking={handleBooking}
            onBack={handleBack}
          />
        )}

        {state.screen === 'confirmation' && state.selectedEvent && state.bookedTickets && (
          <BookingConfirmation
            tickets={state.bookedTickets}
            event={state.selectedEvent}
            onContinueShopping={handleContinueShopping}
          />
        )}

        {state.screen === 'mytickets' && (
          <MyTickets
            userId={state.userId}
            onBack={handleBackFromTickets}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <TicketIcon className="h-5 w-5" />
                TicketHub
              </h3>
              <p className="text-gray-400 text-sm">Your ultimate destination for booking tickets to movies, concerts, sports, and theater shows.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Browse Events</a></li>
                <li><a href="#" className="hover:text-white transition">My Bookings</a></li>
                <li><a href="#" className="hover:text-white transition">Help & Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Movies</a></li>
                <li><a href="#" className="hover:text-white transition">Concerts</a></li>
                <li><a href="#" className="hover:text-white transition">Sports</a></li>
                <li><a href="#" className="hover:text-white transition">Theater</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400 text-sm">📧 support@tickethub.com</p>
              <p className="text-gray-400 text-sm">📱 +1-800-TICKETS</p>
              <p className="text-gray-400 text-sm">🕐 24/7 Customer Support</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm text-center">
              © 2024 TicketHub. All rights reserved. | Full Stack Java Backend | DSA Optimized | React Frontend
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
