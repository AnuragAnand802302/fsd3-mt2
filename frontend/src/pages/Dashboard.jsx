import { useEffect, useState } from 'react';
import { getEvents } from '../services/event.service';
import { getRegistrations } from '../services/registration.service';

function Dashboard({ onNavigate }) {
  const [totalEvents, setTotalEvents] = useState(0);
  const [totalRegistrations, setTotalRegistrations] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        setError('');
        const [eventsData, registrationsData] = await Promise.all([
          getEvents(),
          getRegistrations(),
        ]);
        setTotalEvents(eventsData.length);
        setTotalRegistrations(registrationsData.length);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  return (
    <section>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of campus events and student registrations.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card">
          <p className="empty-state">Loading dashboard summary...</p>
        </div>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Events</span>
            <strong className="stat-value">{totalEvents}</strong>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('events')}
            >
              Manage Events
            </button>
          </div>

          <div className="stat-card">
            <span className="stat-label">Total Registrations</span>
            <strong className="stat-value">{totalRegistrations}</strong>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('registrations')}
            >
              View Registrations
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Dashboard;
