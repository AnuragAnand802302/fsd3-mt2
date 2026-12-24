import { useCallback, useEffect, useState } from 'react';
import EventForm from '../components/EventForm';
import EventList from '../components/EventList';
import { deleteEvent, getEvents } from '../services/event.service';

function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState('');
  const [error, setError] = useState('');

  const fetchEvents = useCallback(async (searchTerm = '') => {
    try {
      setLoading(true);
      setError('');
      const data = await getEvents(searchTerm);
      setEvents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents(search);
  }, [fetchEvents, search]);

  const handleDelete = async (id) => {
    try {
      setDeletingId(id);
      setError('');
      await deleteEvent(id);
      await fetchEvents(search);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId('');
    }
  };

  return (
    <section>
      <div className="page-header">
        <h1>Manage Events</h1>
        <p>Add new campus events, search by title, or delete existing events.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <EventForm onEventAdded={() => fetchEvents(search)} />

      <div className="card search-card">
        <label htmlFor="eventSearch">Search Events by Title</label>
        <div className="search-row">
          <input
            id="eventSearch"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by event title..."
          />
          {search && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSearch('')}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="card">
          <p className="empty-state">Loading events...</p>
        </div>
      ) : (
        <EventList events={events} onDelete={handleDelete} deletingId={deletingId} />
      )}
    </section>
  );
}

export default Events;
