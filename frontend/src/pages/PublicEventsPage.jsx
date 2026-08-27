import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import { getPublicEvents } from '../services/eventService';

const PublicEventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  useEffect(() => {
    fetchPublicEvents();
  }, []);

  const fetchPublicEvents = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getPublicEvents();
      setEvents(data);
    } catch (err) {
      setError('Failed to load public events.');
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter((event) => {
    const term = searchTerm.toLowerCase();
    const matchesText =
      event.title.toLowerCase().includes(term) ||
      event.location.toLowerCase().includes(term);
    const matchesDate = !dateFilter || event.date === dateFilter;
    return matchesText && matchesDate;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setDateFilter('');
  };

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">Explore Events</h1>
        <p className="text-ink-faint text-sm mt-1.5">Public events happening across the community.</p>

        <div className="flex flex-col sm:flex-row gap-3 mt-6 mb-7">
          <input
            type="text"
            placeholder="Search by title or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field max-w-sm"
          />
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="input-field max-w-[180px]"
          />
          {(searchTerm || dateFilter) && (
            <button onClick={clearFilters} className="btn-secondary whitespace-nowrap">
              Clear filters
            </button>
          )}
        </div>

        {loading && <p className="text-ink-faint text-sm">Loading events...</p>}
        {error && (
          <p className="bg-danger-soft text-danger text-sm px-3.5 py-2.5 rounded-xl inline-block">{error}</p>
        )}

        {!loading && !error && filteredEvents.length === 0 && (
          <div className="card p-12 text-center">
            <p className="text-ink-soft">
              {searchTerm || dateFilter ? 'No events match your filters.' : 'No public events available right now.'}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PublicEventsPage;