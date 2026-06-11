import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, Loader, TrendingUp } from 'lucide-react';
import { Event, backend } from '../lib/backend';
import { EventCard } from './EventCard';

interface EventBrowserProps {
  onSelectEvent: (event: Event) => void;
  refreshKey: number;
}

export const EventBrowser: React.FC<EventBrowserProps> = ({ onSelectEvent, refreshKey }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'availability'>('rating');
  const [isLoading, setIsLoading] = useState(false);
  const [events, setEvents] = useState<Event[]>([]);

  const categories = ['All', 'Movie', 'Concert', 'Sports', 'Theater'];

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);

    backend
      .getAllEvents()
      .then((loadedEvents) => {
        if (mounted) {
          setEvents(loadedEvents);
        }
      })
      .catch((error) => {
        console.error(error);
        if (mounted) {
          alert('Unable to load events. Please try again later.');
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
  }, [refreshKey]);

  const filteredEvents = useMemo(() => {
    let filtered = [...events];

    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      filtered = filtered.filter(
        (event) =>
          event.name.toLowerCase().includes(query) ||
          event.location.toLowerCase().includes(query) ||
          event.category.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter((e) => e.category === selectedCategory);
    }

    if (sortBy === 'price') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'availability') {
      filtered.sort(
        (a, b) =>
          b.availableSeats / b.totalSeats - a.availableSeats / a.totalSeats
      );
    }

    return filtered;
  }, [events, searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-3">
                <div className="bg-gradient-to-br from-emerald-700 to-emerald-500 rounded-lg p-2">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                TicketHub
              </h1>
              <p className="text-gray-600 mt-1">Discover and book amazing events</p>
            </div>

            {/* Search Bar */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search events, locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="h-5 w-5 text-gray-500" />
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full font-semibold transition-all duration-200 ${
                      selectedCategory === cat
                        ? 'bg-emerald-700 text-white shadow-lg'
                        : 'bg-white text-gray-700 border border-gray-300 hover:border-emerald-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 md:ml-auto"
              >
                <option value="rating">Sort by: Top Rated</option>
                <option value="price">Sort by: Price (Low to High)</option>
                <option value="availability">Sort by: Availability</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <Loader className="h-12 w-12 text-emerald-700 animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Loading events...</p>
            </div>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎭</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No events found</h2>
            <p className="text-gray-600">Try adjusting your search or filters, or start the backend to load events.</p>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <p className="text-gray-600 font-semibold">
                Showing <span className="text-emerald-700">{filteredEvents.length}</span> event{filteredEvents.length !== 1 ? 's' : ''}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} onSelect={onSelectEvent} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
