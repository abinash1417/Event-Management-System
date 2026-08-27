import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import { getMyEvents } from '../services/eventService';

const todayISO = () => new Date().toISOString().slice(0, 10);

const DashboardPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMyEvents();
  }, []);

  const fetchMyEvents = async () => {
    setLoading(true);
    try {
      const data = await getMyEvents();
      setEvents(data);
    } catch (err) {
      setError('Failed to load your events.');
    } finally {
      setLoading(false);
    }
  };

  const todaysEvents = events.filter((event) => event.date === todayISO());

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {todaysEvents.length > 0 && (
          <div className="bg-primary-soft border border-primary/20 rounded-2xl px-5 py-4 mb-6">
            <p className="text-sm font-semibold text-primary">
              🔔 Reminder: you have {todaysEvents.length} event{todaysEvents.length > 1 ? 's' : ''} today
            </p>
            <ul className="mt-1.5 space-y-0.5">
              {todaysEvents.map((event) => (
                <li key={event.id} className="text-sm text-ink-soft">
                  {event.title} at {event.time?.slice(0, 5)} — {event.location}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">My Events</h1>
            <p className="text-ink-faint text-sm mt-1.5">Events you're hosting.</p>
          </div>
          <Link to="/events/new" className="btn-primary text-center sm:hidden">+ Create Event</Link>
        </div>

        {loading && <p className="text-ink-faint text-sm">Loading events...</p>}
        {error && (
          <p className="bg-danger-soft text-danger text-sm px-3.5 py-2.5 rounded-xl inline-block">{error}</p>
        )}

        {!loading && !error && events.length === 0 && (
          <div className="card p-12 text-center">
            <p className="text-ink-soft">You haven't created any events yet.</p>
            <Link to="/events/new" className="btn-primary inline-block mt-5">Create your first event</Link>
          </div>
        )}

        <div className="flex flex-col gap-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;