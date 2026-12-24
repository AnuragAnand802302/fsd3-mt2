import { useCallback, useEffect, useState } from 'react';
import RegistrationForm from '../components/RegistrationForm';
import { getEvents } from '../services/event.service';
import { getRegistrations } from '../services/registration.service';

function Registrations({ mode = 'list' }) {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const [eventsData, registrationsData] = await Promise.all([
        getEvents(),
        getRegistrations(),
      ]);
      setEvents(eventsData);
      setRegistrations(registrationsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const formatDate = (dateValue) => {
    if (!dateValue) return 'N/A';
    return new Date(dateValue).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <section>
      <div className="page-header">
        <h1>{mode === 'form' ? 'Student Registration' : 'View Registrations'}</h1>
        <p>
          {mode === 'form'
            ? 'Register a student for one of the available campus events.'
            : 'All registered students along with their selected event details.'}
        </p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card">
          <p className="empty-state">Loading data...</p>
        </div>
      ) : mode === 'form' ? (
        <RegistrationForm events={events} onRegistrationAdded={fetchData} />
      ) : (
        <div className="card">
          <h2>Registered Students ({registrations.length})</h2>
          {registrations.length === 0 ? (
            <p className="empty-state">No students have registered yet.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Roll Number</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Event Title</th>
                    <th>Category</th>
                    <th>Venue</th>
                    <th>Event Date</th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.map((reg) => (
                    <tr key={reg._id}>
                      <td className="cell-strong">{reg.studentName}</td>
                      <td>{reg.rollNumber}</td>
                      <td>{reg.email}</td>
                      <td>{reg.department}</td>
                      <td>{reg.eventId?.title || 'Event Removed'}</td>
                      <td>
                        {reg.eventId?.category ? (
                          <span className="badge">{reg.eventId.category}</span>
                        ) : (
                          'N/A'
                        )}
                      </td>
                      <td>{reg.eventId?.venue || 'N/A'}</td>
                      <td>{formatDate(reg.eventId?.eventDate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default Registrations;
