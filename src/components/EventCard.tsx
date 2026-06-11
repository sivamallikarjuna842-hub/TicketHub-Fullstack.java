import React from 'react';
import { Star, MapPin, Calendar, Clock, Ticket } from 'lucide-react';
import { Event } from '../lib/backend';

interface EventCardProps {
  event: Event;
  onSelect: (event: Event) => void;
}

const categoryColors: Record<Event['category'], string> = {
  Movie: 'bg-purple-100 text-purple-800',
  Concert: 'bg-pink-100 text-pink-800',
  Sports: 'bg-green-100 text-green-800',
  Theater: 'bg-blue-100 text-blue-800',
};

export const EventCard: React.FC<EventCardProps> = ({ event, onSelect }) => {
  const getAvailabilityColor = () => {
    const percentage = (event.availableSeats / event.totalSeats) * 100;
    if (percentage > 50) return 'text-green-600 bg-green-50';
    if (percentage > 20) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="group relative overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300">
        <img
          src={event.image}
          alt={event.name}
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        
        {/* Category Badge */}
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-sm font-semibold ${categoryColors[event.category]}`}>
          {event.category}
        </div>

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-yellow-400 text-white rounded-lg px-2 py-1 font-bold">
          <Star className="h-4 w-4 fill-white" />
          {event.rating.toFixed(1)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
          {event.name}
        </h3>

        {/* Event Details */}
        <div className="space-y-2 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-emerald-600" />
            <span>{new Date(event.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-emerald-600" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-emerald-600" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>

        {/* Availability Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-gray-700">Availability</span>
            <span className={`text-xs font-bold px-2 py-1 rounded ${getAvailabilityColor()}`}>
              {event.availableSeats} of {event.totalSeats}
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                (event.availableSeats / event.totalSeats) > 0.5
                  ? 'bg-green-500'
                  : (event.availableSeats / event.totalSeats) > 0.2
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}
              style={{
                width: `${(event.availableSeats / event.totalSeats) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-2xl font-bold text-emerald-700">₹{event.price}</p>
          </div>
          <button
            onClick={() => onSelect(event)}
            className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-200"
          >
            <Ticket className="h-4 w-4" />
            Book
          </button>
        </div>
      </div>
    </div>
  );
};
