const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getEvents = async (search = '') => {
  const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : '';
  const response = await fetch(`${API_BASE_URL}/events${query}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch events');
  }

  return data;
};

export const createEvent = async (eventData) => {
  const response = await fetch(`${API_BASE_URL}/events`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(eventData),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to create event');
  }

  return data;
};

export const deleteEvent = async (id) => {
  const response = await fetch(`${API_BASE_URL}/events/${id}`, {
    method: 'DELETE',
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to delete event');
  }

  return data;
};
