import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, QrCode, Calendar, MapPin } from 'lucide-react';
import { Ticket, backend } from '../lib/backend';

interface MyTicketsProps {
  userId: string;
  onBack: () => void;
}

export const MyTickets: React.FC<MyTicketsProps> = ({ userId, onBack }) => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [expandedTicket, setExpandedTicket] = useState<string | null>(null);
  const [cancelConfirm, setCancelConfirm] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const loadTickets = async () => {
    setIsLoading(true);
    try {
      const loadedTickets = await backend.getUserTickets(userId);
      setTickets(loadedTickets);
    } catch (error: any) {
      console.error(error);
      alert('Unable to load tickets. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, [userId]);

  const handleCancelTicket = async (ticketId: string) => {
    try {
      const result = await backend.cancelTicket(ticketId);
      if (result.success) {
        await loadTickets();
        setCancelConfirm(null);
        alert('Ticket cancelled successfully');
      } else {
        alert(result.message);
      }
    } catch (error: any) {
      console.error(error);
      alert('Unable to cancel ticket. Please try again later.');
    }
  };

  const upcomingTickets = tickets.filter((t) => t.status === 'active');
  const cancelledTickets = tickets.filter((t) => t.status === 'cancelled');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg shadow-sm">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-semibold transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            Back
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Tickets</h1>
            <p className="text-gray-600">View and manage your bookings</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
        {isLoading ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm">
            <div className="text-6xl mb-4">⏳</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading tickets...</h2>
            <p className="text-gray-600">Please wait while we refresh your bookings.</p>
          </div>
        ) : tickets.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm">
            <div className="text-6xl mb-4">🎫</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No tickets yet</h2>
            <p className="text-gray-600 mb-6">Start booking events to see your tickets here</p>
            <button
              onClick={onBack}
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Browse Events
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Upcoming Tickets */}
            {upcomingTickets.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  Upcoming Events ({upcomingTickets.length})
                </h2>
                <div className="space-y-4">
                  {upcomingTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
                    >
                      {/* Collapsed View */}
                      <div
                        onClick={() =>
                          setExpandedTicket(
                            expandedTicket === ticket.id ? null : ticket.id
                          )
                        }
                        className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                              {ticket.eventName}
                            </h3>
                            <div className="flex flex-col md:flex-row gap-4 text-gray-600">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-emerald-700" />
                                <span>{new Date(ticket.bookingDate).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-emerald-700" />
                                <span>Seat {ticket.seatNumber}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600 mb-1">Price</p>
                            <p className="text-2xl font-bold text-emerald-700">₹{ticket.price}</p>
                          </div>
                        </div>
                      </div>

                      {/* Expanded View */}
                      {expandedTicket === ticket.id && (
                        <div className="border-t bg-gray-50 p-6 space-y-6">
                          {/* Ticket ID */}
                          <div>
                            <p className="text-sm text-gray-600 font-semibold mb-2">Ticket ID</p>
                            <p className="font-mono text-gray-900 break-all text-sm">
                              {ticket.id}
                            </p>
                          </div>

                          {/* QR Code */}
                          <div>
                            <p className="text-sm text-gray-600 font-semibold mb-3">
                              Scan at Entry
                            </p>
                            <div className="bg-white border-4 border-emerald-700 rounded-lg p-4 w-fit">
                              <div className="w-48 h-48 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded flex items-center justify-center">
                                <div className="text-center text-white">
                                  <QrCode className="h-12 w-12 mx-auto mb-2" />
                                  <p className="font-bold text-sm">QR Code</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Booking Details */}
                          <div className="grid grid-cols-2 gap-4 bg-white rounded-lg p-4">
                            <div>
                              <p className="text-xs text-gray-600 font-semibold">Seat</p>
                              <p className="text-lg font-bold text-gray-900">
                                {ticket.seatNumber}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-600 font-semibold">Price</p>
                              <p className="text-lg font-bold text-emerald-700">₹{ticket.price}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-600 font-semibold">Booked</p>
                              <p className="text-lg font-bold text-gray-900">
                                {new Date(ticket.bookingDate).toLocaleDateString()}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-600 font-semibold">Status</p>
                              <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                                {ticket.status}
                              </span>
                            </div>
                          </div>

                          {/* Instructions */}
                          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                            <p className="font-semibold text-emerald-900 mb-2">Important</p>
                            <ul className="text-sm text-emerald-800 space-y-1">
                              <li>• Arrive 15 minutes before the event</li>
                              <li>• Bring a valid ID proof</li>
                              <li>• Show this QR code at entry</li>
                            </ul>
                          </div>

                          {/* Cancel Button */}
                          {cancelConfirm === ticket.id ? (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                              <p className="text-red-900 font-semibold mb-4">
                                Are you sure you want to cancel this ticket?
                              </p>
                              <div className="flex gap-3">
                                <button
                                  onClick={() => handleCancelTicket(ticket.id)}
                                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                                >
                                  Yes, Cancel
                                </button>
                                <button
                                  onClick={() => setCancelConfirm(null)}
                                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 px-4 py-2 rounded-lg font-semibold transition-colors"
                                >
                                  No, Keep
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => setCancelConfirm(ticket.id)}
                              className="w-full bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg font-semibold transition-colors"
                            >
                              Cancel Ticket
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cancelled Tickets */}
            {cancelledTickets.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-600" />
                  Cancelled Tickets ({cancelledTickets.length})
                </h2>
                <div className="space-y-2">
                  {cancelledTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="bg-gray-100 rounded-lg p-4 opacity-75"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-700 line-through">
                            {ticket.eventName}
                          </p>
                          <p className="text-sm text-gray-600">
                            Seat {ticket.seatNumber}
                          </p>
                        </div>
                        <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                          Cancelled
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
