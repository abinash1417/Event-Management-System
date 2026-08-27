import axiosInstance from '../api/axiosInstance';

export const createEvent = async (eventData) => {
  const response = await axiosInstance.post('/events', eventData);
  return response.data;
};

export const getMyEvents = async () => {
  const response = await axiosInstance.get('/events/my');
  return response.data;
};

export const getPublicEvents = async () => {
  const response = await axiosInstance.get('/events/public');
  return response.data;
};

export const getEventById = async (id) => {
  const response = await axiosInstance.get(`/events/${id}`);
  return response.data;
};

export const updateEvent = async (id, eventData) => {
  const response = await axiosInstance.put(`/events/${id}`, eventData);
  return response.data;
};

export const deleteEvent = async (id) => {
  await axiosInstance.delete(`/events/${id}`);
};