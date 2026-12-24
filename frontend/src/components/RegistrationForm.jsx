import { useState } from 'react';
import { createRegistration } from '../services/registration.service';

const INITIAL_FORM = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: '',
  eventId: '',
};

function RegistrationForm({ events, onRegistrationAdded }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (
      !formData.studentName.trim() ||
      !formData.rollNumber.trim() ||
      !formData.email.trim() ||
      !formData.department.trim() ||
      !formData.eventId
    ) {
      setError('All fields are mandatory.');
      return;
    }

    try {
      setLoading(true);
      await createRegistration(formData);
      setFormData(INITIAL_FORM);
      setSuccess('Student registered successfully.');
      if (onRegistrationAdded) {
        await onRegistrationAdded();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Register Student for an Event</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {events.length === 0 ? (
        <p className="empty-state">
          No events are currently available. Please add an event first in Manage Events.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="e.g. Aarav Sharma"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="rollNumber">Roll Number</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              value={formData.rollNumber}
              onChange={handleChange}
              placeholder="e.g. 24CSE101"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. aarav@campus.edu"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="department">Department</label>
            <input
              id="department"
              name="department"
              type="text"
              value={formData.department}
              onChange={handleChange}
              placeholder="e.g. Computer Science"
              required
            />
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="eventId">Select Event</label>
            <select
              id="eventId"
              name="eventId"
              value={formData.eventId}
              onChange={handleChange}
              required
            >
              <option value="">-- Select an Event --</option>
              {events.map((event) => (
                <option key={event._id} value={event._id}>
                  {event.title} ({event.category} - {event.venue})
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions form-group-full">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Registering...' : 'Register Student'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default RegistrationForm;
