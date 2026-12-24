import { useState } from 'react';
import { createEvent } from '../services/event.service';

const INITIAL_FORM = {
  title: '',
  description: '',
  category: 'Workshop',
  venue: '',
  eventDate: '',
  maxParticipants: '',
};

const CATEGORIES = ['Workshop', 'Seminar', 'Hackathon', 'Competition'];

function EventForm({ onEventAdded }) {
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
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.category ||
      !formData.venue.trim() ||
      !formData.eventDate ||
      !formData.maxParticipants
    ) {
      setError('All fields are mandatory.');
      return;
    }

    try {
      setLoading(true);
      await createEvent({
        ...formData,
        maxParticipants: Number(formData.maxParticipants),
      });
      setFormData(INITIAL_FORM);
      setSuccess('Event added successfully.');
      if (onEventAdded) {
        await onEventAdded();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Add New Event</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label htmlFor="title">Event Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Web Development Bootcamp"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter event details"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="venue">Venue</label>
          <input
            id="venue"
            name="venue"
            type="text"
            value={formData.venue}
            onChange={handleChange}
            placeholder="e.g. Auditorium Hall A"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="eventDate">Event Date</label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            value={formData.eventDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="maxParticipants">Max Participants</label>
          <input
            id="maxParticipants"
            name="maxParticipants"
            type="number"
            min="1"
            value={formData.maxParticipants}
            onChange={handleChange}
            placeholder="e.g. 100"
            required
          />
        </div>

        <div className="form-actions form-group-full">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Adding Event...' : 'Add Event'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EventForm;
