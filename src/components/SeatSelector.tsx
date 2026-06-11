import React, { useState, useEffect } from 'react';
import { ChevronLeft, AlertCircle, Loader } from 'lucide-react';
import { Event, backend } from '../lib/backend';

interface SeatSelectorProps {
  event: Event;
  onBooking: (seats: string[], vipPriority: boolean) => void;
  onBack: () => void;
}

export const SeatSelector: React.FC<SeatSelectorProps> = ({
  event,
  onBooking,
  onBack,
}) => {
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [vipPriority, setVipPriority] = useState(false);
  const [seatLayout, setSeatLayout] = useState<{ seatId: number; available: boolean; row: number; col: number }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const cols = 10;

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    setSelectedSeats([]);

    backend
      .getSeatLayout(event.id)
      .then((layout) => {
        if (mounted) {
          setSeatLayout(layout);
        }
      })
      .catch((error) => {
        console.error(error);
        if (mounted) {
          alert('Unable to load seat layout. Please try again later.');
        }
      })
      .finally(() => {
        if (mounted) {
          setIsLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [event.id]);

  const toggleSeat = (seatId: number) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    );
  };

  const handleBook = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    onBooking(
      selectedSeats.map((s) => s.toString()),
      vipPriority
    );
  };

  const formatSeatNumber = (seatId: number): string => {
    const row = String.fromCharCode(65 + Math.floor((seatId - 1) / cols));
    const col = ((seatId - 1) % cols) + 1;
    return `${row}${col}`;
  };

  const totalPrice = selectedSeats.length * event.price;

  // Group seats by row
  const seatsByRow: Record<string, typeof seatLayout> = {};
  seatLayout.forEach((seat) => {
    const rowLetter = String.fromCharCode(65 + seat.row);
    if (!seatsByRow[rowLetter]) {
      seatsByRow[rowLetter] = [];
    }
    seatsByRow[rowLetter].push(seat);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-700 hover:text-emerald-700 font-semibold transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
            Back
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{event.name}</h1>
            <p className="text-gray-600">{event.location}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Seat Selection Area */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              {/* Screen Label */}
              <div className="mb-12 text-center">
                <div className="inline-block">
                  <div className="h-2 w-64 bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-400 rounded-full shadow-lg mb-2" />
                  <p className="text-gray-600 font-semibold">SCREEN</p>
                </div>
              </div>

              {/* Seat Grid */}
              {isLoading ? (
                <div className="flex items-center justify-center h-64">
                  <Loader className="h-12 w-12 text-emerald-700 animate-spin" />
                </div>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {Object.entries(seatsByRow).map(([rowLetter, seats]) => (
                  <div key={rowLetter} className="flex items-center gap-4">
                    <span className="w-8 text-center font-bold text-gray-700 text-lg">
                      {rowLetter}
                    </span>
                    <div className="flex gap-2 flex-wrap">
                      {seats.map((seat) => {
                        const isSelected = selectedSeats.includes(seat.seatId);
                        return (
                          <button
                            key={seat.seatId}
                            onClick={() => toggleSeat(seat.seatId)}
                            disabled={!seat.available && !isSelected}
                            className={`
                              w-10 h-10 rounded-lg font-bold text-sm transition-all duration-200
                              ${
                                isSelected
                                  ? 'bg-emerald-700 text-white shadow-lg scale-105'
                                  : seat.available
                                  ? 'bg-green-100 text-green-700 hover:bg-green-200 cursor-pointer'
                                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                              }
                            `}
                            title={`Seat ${formatSeatNumber(seat.seatId)}`}
                          >
                            {(seat.seatId - 1) % cols + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
                </div>
              )}

              {/* Legend */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-green-100" />
                    <span className="text-gray-700">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-emerald-700" />
                    <span className="text-gray-700">Selected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-gray-300" />
                    <span className="text-gray-700">Booked</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="h-fit sticky top-8">
            <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Booking Summary</h2>
                
                {/* Selected Seats */}
                {selectedSeats.length > 0 && (
                  <div className="bg-emerald-50 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-700 mb-2">
                      <span className="font-bold">Selected Seats:</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedSeats.sort((a, b) => a - b).map((seatId) => (
                        <span
                          key={seatId}
                          className="bg-emerald-700 text-white px-3 py-1 rounded-full text-sm font-semibold"
                        >
                          {formatSeatNumber(seatId)}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedSeats.length === 0 && (
                  <div className="flex gap-2 bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                    <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                    <p className="text-sm text-yellow-800">Select seats to proceed with booking</p>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 border-t pt-4">
                <div className="flex justify-between text-gray-700">
                  <span>Seats × {event.price}</span>
                  <span>₹{selectedSeats.length * event.price}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Taxes & Fees</span>
                  <span>₹{Math.round(totalPrice * 0.18)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-emerald-700 border-t pt-2">
                  <span>Total</span>
                  <span>₹{Math.round(totalPrice * 1.18)}</span>
                </div>
              </div>

              {/* VIP Priority */}
              <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-lg p-4 border border-emerald-200">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vipPriority}
                    onChange={(e) => setVipPriority(e.target.checked)}
                    className="w-5 h-5 rounded text-emerald-600 cursor-pointer"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">VIP Priority Processing</p>
                    <p className="text-xs text-gray-600">Get instant confirmation (No extra charge)</p>
                  </div>
                </label>
              </div>

              {/* Book Button */}
              <button
                onClick={handleBook}
                disabled={selectedSeats.length === 0}
                className={`w-full py-3 rounded-lg font-bold text-white transition-all duration-200 ${
                  selectedSeats.length === 0
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-gradient-to-r from-emerald-700 to-emerald-800 hover:shadow-lg hover:scale-105'
                }`}
              >
                Book {selectedSeats.length > 0 ? `${selectedSeats.length} Seat(s)` : 'Seats'}
              </button>

              {/* Event Info */}
              <div className="text-xs text-gray-600 space-y-1 bg-gray-50 rounded-lg p-3">
                <p>📅 {new Date(event.date).toLocaleDateString()}</p>
                <p>🕐 {event.time}</p>
                <p>📍 {event.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
