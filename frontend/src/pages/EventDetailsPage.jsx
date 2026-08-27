import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getEventById, deleteEvent } from '../services/eventService';
import { submitRsvp, getRsvpsForEvent } from '../services/rsvpService';
import { useAuth } from '../context/AuthContext';

const EventDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rsvpStatus, setRsvpStatus] = useState('GOING');
  const [rsvpMessage, setRsvpMessage] = useState('');
  const [rsvpLoading, setRsvpLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const isOwner = event && user && event.ownerId === user.id;

  useEffect(() => {
    fetchEvent();
  }, [id]);

  useEffect(() => {
    if (event && isOwner) {
      fetchRsvps();
    }
  }, [event]);

  const fetchEvent = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getEventById(id);
      setEvent(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load event. It may not exist or you may not have access.');
    } finally {
      setLoading(false);
    }
  };

  const fetchRsvps = async () => {
    try {
      const data = await getRsvpsForEvent(id);
      setRsvps(data);
    } catch (err) {
      console.error('Failed to load RSVPs', err);
    }
  };

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    setRsvpLoading(true);
    setRsvpMessage('');
    try {
      await submitRsvp(id, rsvpStatus);
      setRsvpMessage(`Your RSVP has been set to ${rsvpStatus.replace('_', ' ').toLowerCase()}.`);
    } catch (err) {
      setRsvpMessage(err.response?.data?.message || 'Failed to submit RSVP.');
    } finally {
      setRsvpLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this event? This cannot be undone.');
    if (!confirmed) return;

    setDeleteLoading(true);
    try {
      await deleteEvent(id);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete event.');
      setDeleteLoading(false);
    }
  };

  const handleCopyLink = async () => {
    const link = window.location.href;
    try {
      await navigator.clipboard.writeText(link);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas">
        <Navbar />
        <p className="max-w-2xl mx-auto px-4 sm:px-6 py-14 text-ink-faint text-sm">Loading event...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-canvas">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
          <p className="bg-danger-soft text-danger text-sm px-3.5 py-2.5 rounded-xl inline-block mb-4">{error}</p>
          <br />
          <Link to="/dashboard" className="text-primary font-semibold hover:underline text-sm">← Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">{event.title}</h1>
          <span className={event.visibility === 'PUBLIC' ? 'badge-public' : 'badge-private'}>
            {event.visibility}
          </span>
        </div>

        <div className="card p-6 sm:p-7 space-y-3">
          <p className="text-sm text-ink-soft"><span className="font-semibold text-ink">📅 Date</span> &nbsp;{event.date}</p>
          <p className="text-sm text-ink-soft"><span className="font-semibold text-ink">🕒 Time</span> &nbsp;{event.time?.slice(0, 5)}</p>
          <p className="text-sm text-ink-soft"><span className="font-semibold text-ink">📍 Location</span> &nbsp;{event.location}</p>
          <p className="text-sm text-ink-soft"><span className="font-semibold text-ink">👤 Hosted by</span> &nbsp;{event.ownerName}</p>
          {event.description && (
            <div className="pt-2 border-t border-border mt-4">
              <p className="text-sm font-semibold text-ink mb-1">Description</p>
              <p className="text-sm text-ink-soft">{event.description}</p>
            </div>
          )}
        </div>

        {event.visibility === 'PUBLIC' && (
          <button onClick={handleCopyLink} className="btn-secondary mt-4">
            {linkCopied ? '✓ Link copied' : '🔗 Copy invite link'}
          </button>
        )}

        {isOwner && (
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <button onClick={() => navigate(`/events/${id}/edit`)} className="btn-secondary">
              Edit Event
            </button>
            <button onClick={handleDelete} disabled={deleteLoading} className="btn-danger">
              {deleteLoading ? 'Deleting...' : 'Delete Event'}
            </button>
          </div>
        )}

        {!isOwner && (
          <div className="card p-6 sm:p-7 mt-6">
            <h2 className="font-display text-lg font-bold text-ink">RSVP to this event</h2>
            <form onSubmit={handleRsvpSubmit} className="flex flex-col sm:flex-row gap-3 mt-4">
              <select
                value={rsvpStatus}
                onChange={(e) => setRsvpStatus(e.target.value)}
                className="input-field flex-1"
              >
                <option value="GOING">Going</option>
                <option value="MAYBE">Maybe</option>
                <option value="NOT_GOING">Not Going</option>
              </select>
              <button type="submit" disabled={rsvpLoading} className="btn-primary whitespace-nowrap">
                {rsvpLoading ? 'Submitting...' : 'Submit RSVP'}
              </button>
            </form>
            {rsvpMessage && <p className="text-success text-sm mt-3">{rsvpMessage}</p>}
          </div>
        )}

        {isOwner && (
          <div className="card p-6 sm:p-7 mt-6">
            <h2 className="font-display text-lg font-bold text-ink">RSVPs ({rsvps.length})</h2>
            {rsvps.length === 0 ? (
              <p className="text-ink-faint text-sm mt-3">No one has RSVP'd yet.</p>
            ) : (
              <ul className="mt-4 space-y-2">
                {rsvps.map((rsvp) => (
                  <li key={rsvp.id} className="flex items-center justify-between bg-canvas px-4 py-3 rounded-xl">
                    <span className="text-sm text-ink font-medium">{rsvp.userName}</span>
                    <span className={`status-${rsvp.status.toLowerCase()}`}>
                      {rsvp.status.replace('_', ' ')}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <Link to="/dashboard" className="inline-block mt-8 text-primary font-semibold hover:underline text-sm">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default EventDetailsPage;