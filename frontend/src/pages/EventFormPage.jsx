import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { createEvent, updateEvent, getEventById } from '../services/eventService';

const EventFormPage = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    visibility: 'PUBLIC',
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEditMode) {
      fetchEvent();
    }
  }, [id]);

  const fetchEvent = async () => {
    try {
      const event = await getEventById(id);
      setFormData({
        title: event.title,
        description: event.description || '',
        date: event.date,
        time: event.time.slice(0, 5),
        location: event.location,
        visibility: event.visibility,
      });
    } catch (err) {
      setError('Failed to load event details.');
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const payload = {
      ...formData,
      time: formData.time.length === 5 ? `${formData.time}:00` : formData.time,
    };

    try {
      if (isEditMode) {
        await updateEvent(id, payload);
      } else {
        await createEvent(payload);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save event. Please check your input.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-canvas">
        <Navbar />
        <p className="max-w-lg mx-auto px-4 sm:px-6 py-14 text-ink-faint text-sm">Loading event...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-7">
          {isEditMode ? 'Edit Event' : 'Create Event'}
        </h1>

        <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
          {error && (
            <p className="bg-danger-soft text-danger text-sm px-3.5 py-2.5 rounded-xl mb-1">{error}</p>
          )}

          <label className="field-label">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="input-field"
            required
          />

          <label className="field-label">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="input-field resize-none"
          />

          <div className="flex flex-col sm:flex-row gap-0 sm:gap-4">
            <div className="flex-1">
              <label className="field-label">Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <div className="flex-1">
              <label className="field-label">Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
          </div>

          <label className="field-label">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="input-field"
            required
          />

          <label className="field-label">Visibility</label>
          <select
            name="visibility"
            value={formData.visibility}
            onChange={handleChange}
            className="input-field"
          >
            <option value="PUBLIC">Public — anyone can view and RSVP</option>
            <option value="PRIVATE">Private — only you can view</option>
          </select>

          <button type="submit" disabled={loading} className="btn-primary w-full mt-7 py-3">
            {loading ? 'Saving...' : isEditMode ? 'Update Event' : 'Create Event'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EventFormPage;