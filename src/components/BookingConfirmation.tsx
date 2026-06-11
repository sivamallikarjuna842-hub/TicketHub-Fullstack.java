import React from 'react';
import { CheckCircle, Download, Home, Copy, Check } from 'lucide-react';
import { Ticket, Event } from '../lib/backend';

interface BookingConfirmationProps {
  tickets: Ticket[];
  event: Event;
  onContinueShopping: () => void;
}

export const BookingConfirmation: React.FC<BookingConfirmationProps> = ({
  tickets,
  event,
  onContinueShopping,
}) => {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const copyToClipboard = (ticketId: string) => {
    navigator.clipboard.writeText(ticketId);
    setCopiedId(ticketId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const totalAmount = tickets.reduce((sum, ticket) => sum + ticket.price, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full blur-md opacity-50 animate-pulse" />
              <CheckCircle className="h-20 w-20 text-green-600 relative" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-lg text-gray-600">
            Your tickets have been successfully booked
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-8">
          {/* Event Header */}
          <div className="bg-gradient-to-r from-emerald-700 to-emerald-800 p-8 text-white">
            <h2 className="text-3xl font-bold mb-2">{event.name}</h2>
            <p className="text-emerald-100">{event.location}</p>
          </div>

          {/* Booking Details */}
          <div className="p-8 space-y-6">
            {/* Event Info Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-emerald-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 font-semibold">Date</p>
                <p className="text-lg font-bold text-gray-900">
                  {new Date(event.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div className="bg-emerald-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 font-semibold">Time</p>
                <p className="text-lg font-bold text-gray-900">{event.time}</p>
              </div>
              <div className="bg-emerald-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 font-semibold">Seats</p>
                <p className="text-lg font-bold text-gray-900">{tickets.length}</p>
              </div>
            </div>

            {/* Tickets List */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Your Tickets</h3>
              <div className="space-y-3">
                {tickets.map((ticket, idx) => (
                  <div
                    key={ticket.id}
                    className="border-2 border-dashed border-emerald-300 rounded-lg p-4 bg-gradient-to-r from-emerald-50 to-emerald-100"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-emerald-700 text-white rounded-lg p-3 font-bold text-xl">
                          {ticket.seatNumber}
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Ticket {idx + 1}</p>
                          <p className="font-semibold text-gray-900">
                            Seat {ticket.seatNumber}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(ticket.bookingDate).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => copyToClipboard(ticket.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                          copiedId === ticket.id
                            ? 'bg-green-600 text-white'
                            : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                        }`}
                      >
                        {copiedId === ticket.id ? (
                          <>
                            <Check className="h-4 w-4" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copy ID
                          </>
                        )}
                      </button>
                    </div>

                    {/* QR Code Placeholder */}
                    <div className="mt-3 pt-3 border-t border-emerald-200">
                      <p className="text-xs text-gray-600 mb-2 font-mono break-all">
                        ID: {ticket.id}
                      </p>
                      <div className="bg-white border-2 border-emerald-300 rounded p-3 inline-block">
                        <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded flex items-center justify-center text-white text-xs font-bold text-center">
                          QR CODE
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-gray-50 rounded-lg p-6 space-y-3 border-l-4 border-emerald-700">
              <h3 className="font-bold text-gray-900 text-lg">Price Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-gray-700">
                  <span>Ticket Price × {tickets.length}</span>
                  <span className="font-semibold">₹{totalAmount}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Taxes & Fees</span>
                  <span className="font-semibold">₹{Math.round(totalAmount * 0.18)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-emerald-700 border-t pt-2">
                  <span>Total Amount Paid</span>
                  <span>₹{Math.round(totalAmount * 1.18)}</span>
                </div>
              </div>
            </div>

            {/* Important Info */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
              <p className="font-semibold text-emerald-900 mb-2">Important Information</p>
              <ul className="text-sm text-emerald-800 space-y-1">
                <li>✓ Please arrive 15 minutes before the event</li>
                <li>✓ Bring valid ID proof for verification</li>
                <li>✓ Keep your ticket ID safe for entry</li>
                <li>✓ Cancellation allowed up to 2 hours before event</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => window.print()}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-900 py-3 rounded-lg font-bold transition-colors"
              >
                <Download className="h-5 w-5" />
                Download
              </button>
              <button
                onClick={onContinueShopping}
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white py-3 rounded-lg font-bold transition-colors"
              >
                <Home className="h-5 w-5" />
                Continue Shopping
              </button>
            </div>
          </div>
        </div>

        {/* Confirmation Number */}
        <div className="text-center bg-white rounded-xl shadow-lg p-6">
          <p className="text-gray-600 mb-2">Confirmation Number</p>
          <p className="text-2xl font-bold text-emerald-700 font-mono">
            TKT-{Date.now().toString().slice(-8)}
          </p>
          <p className="text-xs text-gray-500 mt-2">Check your email for confirmation details</p>
        </div>
      </div>
    </div>
  );
};
