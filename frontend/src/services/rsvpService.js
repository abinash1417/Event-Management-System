import axiosInstance from '../api/axiosInstance';

export const submitRsvp = async (eventId, status) => {
  const response = await axiosInstance.post(`/events/${eventId}/rsvp`, { status });
  return response.data;
};

export const getRsvpsForEvent = async (eventId) => {
  const response = await axiosInstance.get(`/events/${eventId}/rsvp`);
  return response.data;
};