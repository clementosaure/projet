import axios from 'axios';

const SPACEX_API_URL = 'https://api.spacexdata.com/v4';

const api = axios.create({
  baseURL: SPACEX_API_URL,
});

export const getLaunches = async (query = {}) => {
  const response = await api.post('/launches/query', query);
  return response.data;
};

export const getLaunchById = async (id) => {
  const response = await api.post('/launches/query', {
    query: { _id: id },
    options: {
      populate: ['payloads', 'rocket', 'launchpad'],
      limit: 1
    }
  });
  return response.data.docs[0];
};

export const getLatestLaunch = async () => {
  const response = await api.get('/launches/latest');
  return response.data;
};

export const getUpcomingLaunches = async () => {
  const response = await api.get('/launches/upcoming');
  return response.data;
};

export const getPastLaunches = async () => {
  const response = await api.get('/launches/past');
  return response.data;
};

export const getRockets = async () => {
  const response = await api.get('/rockets');
  return response.data;
};

export const getShips = async () => {
  const response = await api.get('/ships');
  return response.data;
};

export const getHistory = async () => {
  const response = await api.get('/history');
  return response.data;
};

export const getDragons = async () => {
  const response = await api.get('/dragons');
  return response.data;
};

export const getCrew = async () => {
  const response = await api.get('/crew');
  return response.data;
};

export const getLandpads = async () => {
  const response = await api.get('/landpads');
  return response.data;
};

export const getLaunchpads = async () => {
  const response = await api.get('/launchpads');
  return response.data;
};

export const getCompany = async () => {
  const response = await api.get('/company');
  return response.data;
};

export const getRoadster = async () => {
  const response = await api.get('/roadster');
  return response.data;
};

export const getStarlink = async () => {
  const response = await api.post('/starlink/query', {
    options: { limit: 20 }
  });
  return response.data.docs;
};

export default api;
