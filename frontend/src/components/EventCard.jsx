import { Link } from 'react-router-dom';

const monthAbbrev = (dateStr) =>
  new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { month: 'short' }).toUpperCase();

const dayNumber = (dateStr) =>
  new Date(dateStr + 'T00:00:00').getDate();

const EventCard = ({ event }) => {
  return (
    <Link to={`/events/${event.id}`} className="block group">
      <div className="card p-5 flex gap-4 hover:border-primary/30 hover:shadow-[0_2px_8px_rgba(37,99,235,0.08),0_12px_32px_rgba(37,99,235,0.06)] transition-all">
        <div className="date-chip">
          <span className="text-[10px] font-bold tracking-wide">{monthAbbrev(event.date)}</span>
          <span className="font-display text-lg font-bold leading-none">{dayNumber(event.date)}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base font-bold text-ink leading-snug group-hover:text-primary transition-colors truncate">
              {event.title}
            </h3>
            <span className={`${event.visibility === 'PUBLIC' ? 'badge-public' : 'badge-private'} shrink-0`}>
              {event.visibility}
            </span>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-2">
            <p className="text-sm text-ink-soft">🕒 {event.time?.slice(0, 5)}</p>
            <p className="text-sm text-ink-soft truncate">📍 {event.location}</p>
          </div>

          {event.description && (
            <p className="text-sm text-ink-faint mt-2 line-clamp-2">{event.description}</p>
          )}

          <p className="text-xs text-ink-faint mt-3">Hosted by {event.ownerName}</p>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;