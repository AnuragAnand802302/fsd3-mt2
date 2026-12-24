const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getRegistrations = async () => {
  const response = await fetch(`${API_BASE_URL}/registrations`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch registrations');
  }

  return data;
};

export const createRegistration = async (registrationData) => {
  const response = await fetch(`${API_BASE_URL}/registrations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(registrationData),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to register student');
  }

  return data;
};
